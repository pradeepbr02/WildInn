// ZeptoMail (Zoho) transactional email — booking confirmation/receipt after payment.
import { generateInvoicePdf } from './invoice.js';

const ZEPTOMAIL_URL = 'https://api.zeptomail.in/v1.1/email';

/** Format paise (integer) as an INR string, e.g. 899900 -> "₹8,999". Mirrors src/lib/money.ts. */
function formatINR(paise) {
  const rupees = Math.round(Number(paise) || 0) / 100;
  const whole = Number.isInteger(rupees);
  return '₹' + rupees.toLocaleString('en-IN', { minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: 2 });
}

function hasMail() {
  return Boolean(process.env.ZEPTOMAIL_API_KEY && process.env.ZEPTOMAIL_FROM_EMAIL);
}

function fmtDate(d) {
  if (!d) return null;
  return new Date(`${d}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
}

function nightsBetween(checkIn, checkOut) {
  if (!checkIn || !checkOut) return null;
  const a = new Date(`${checkIn}T00:00:00`);
  const b = new Date(`${checkOut}T00:00:00`);
  const diff = Math.round((b.getTime() - a.getTime()) / 86400000);
  return diff > 0 ? diff : null;
}

function receiptHtml(order) {
  const checkIn = fmtDate(order.check_in_date);
  const checkOut = fmtDate(order.check_out_date);
  const rows = [
    ['Destination', order.slug],
    ['Package', order.package_name],
    checkIn && checkOut ? ['Stay', `${checkIn} – ${checkOut}`] : null,
    ['Travellers', `${order.adults} adult${order.adults === 1 ? '' : 's'}${order.children_under10 > 0 ? ` + ${order.children_under10} child${order.children_under10 === 1 ? '' : 'ren'} (under 10)` : ''}`],
    order.coupon_code ? ['Coupon', order.coupon_code] : null,
    ['Amount paid', formatINR(order.amount)],
    ['Order reference', order.razorpay_order_id],
  ].filter(Boolean);

  const rowsHtml = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:8px 0;color:#8a8a8a;font-size:13px;">${label}</td>
          <td style="padding:8px 0;color:#111;font-size:13px;text-align:right;font-weight:600;">${value}</td>
        </tr>`
    )
    .join('');

  return `
    <div style="max-width:520px;margin:0 auto;font-family:Georgia,'Times New Roman',serif;background:#0a0a0a;padding:32px 28px;border-radius:16px;color:#fff;">
      <p style="margin:0 0 4px;font-size:11px;letter-spacing:0.15em;text-transform:uppercase;color:#D4AF37;">Wild Inn</p>
      <h1 style="margin:0 0 20px;font-size:22px;font-weight:normal;">Your booking is confirmed</h1>
      <p style="margin:0 0 24px;font-size:14px;line-height:1.6;color:#cfcfcf;">
        Hi ${order.customer_name || 'there'}, thank you for booking with us. Here's your receipt — our team will
        reach out on <strong style="color:#fff;">${order.customer_phone || 'your phone'}</strong> to finalise the details.
      </p>
      <table style="width:100%;border-collapse:collapse;background:#141414;border-radius:12px;padding:16px;display:block;">
        ${rowsHtml}
      </table>
      <p style="margin:24px 0 0;font-size:12px;color:#7a7a7a;">
        This amount is non-refundable once paid. Questions? Reply to this email or write to
        support@wildinn.in.
      </p>
    </div>`;
}

/**
 * Best-effort order-confirmation email. Never throws — a failed send should
 * never break the payment-verification response the customer is waiting on.
 */
export async function sendOrderConfirmation(order) {
  if (!hasMail()) return;
  if (!order?.customer_email) return;

  try {
    const pdf = await generateInvoicePdf({
      invoiceRef: order.razorpay_order_id,
      customerName: order.customer_name,
      destination: order.slug,
      packageName: order.package_name,
      checkIn: fmtDate(order.check_in_date) || '—',
      checkOut: fmtDate(order.check_out_date) || '—',
      nights: nightsBetween(order.check_in_date, order.check_out_date),
      total: order.amount / 100,
      amountPaid: order.amount / 100,
      balanceDue: 0,
    });

    const res = await fetch(ZEPTOMAIL_URL, {
      method: 'POST',
      headers: {
        Authorization: `Zoho-enczapikey ${process.env.ZEPTOMAIL_API_KEY}`,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        from: {
          address: process.env.ZEPTOMAIL_FROM_EMAIL,
          name: process.env.ZEPTOMAIL_FROM_NAME || 'Wild Inn',
        },
        to: [
          {
            email_address: {
              address: order.customer_email,
              name: order.customer_name || undefined,
            },
          },
        ],
        subject: `Booking confirmed — ${order.package_name}`,
        htmlbody: receiptHtml(order),
        attachments: [
          {
            content: pdf.toString('base64'),
            mime_type: 'application/pdf',
            name: `Wild-Inn-Invoice-${order.razorpay_order_id}.pdf`,
          },
        ],
      }),
    });
    if (!res.ok) {
      const body = await res.text().catch(() => '');
      console.error('[zeptomail] send failed', res.status, body);
    }
  } catch (e) {
    console.error('[zeptomail] send error', e);
  }
}
