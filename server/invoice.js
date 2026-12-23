// PDF invoice generation (pdfkit) — attached to booking confirmation emails.
import PDFDocument from 'pdfkit';

// pdfkit's built-in fonts only support WinAnsi (Latin-1) — no ₹ glyph, so use
// the standard ASCII "INR" prefix instead of the rupee sign to avoid garbled output.
function money(n) {
  return 'INR ' + Math.round(n || 0).toLocaleString('en-IN');
}

function row(doc, label, value, opts = {}) {
  const y = doc.y;
  doc.fontSize(opts.size || 10).fillColor('#888888').text(label, 50, y, { width: 220 });
  doc
    .fontSize(opts.size || 10)
    .fillColor(opts.color || '#0A0A0A')
    .text(value, 295, y, { width: 250, align: 'right' });
  doc.moveDown(opts.gap ?? 0.7);
}

/**
 * Build a one-page invoice PDF and resolve with its Buffer.
 * `balanceDue` defaults to 0 (fully paid); pass a positive value for a
 * partial/advance payment where the rest is due later.
 */
export function generateInvoicePdf({
  invoiceRef,
  customerName,
  destination,
  packageName,
  checkIn,
  checkOut,
  nights,
  total,
  amountPaid,
  balanceDue = 0,
}) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: 'A4', margin: 50 });
    const chunks = [];
    doc.on('data', (c) => chunks.push(c));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    doc.fontSize(20).fillColor('#0A0A0A').text('WILD INN', 50, 50);
    doc.fontSize(9).fillColor('#888888').text('Luxury Wildlife Safaris · support@wildinn.in', 50, 76);

    doc.fontSize(16).fillColor('#0A0A0A').text('Booking Invoice', 50, 120);
    doc.fontSize(9).fillColor('#888888').text(`Invoice Ref: ${invoiceRef}`, 50, 144);
    doc
      .fontSize(9)
      .fillColor('#888888')
      .text(`Date: ${new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}`, 50, 158);

    doc.fontSize(9).fillColor('#888888').text('Billed to', 50, 190);
    doc.fontSize(11).fillColor('#0A0A0A').text(customerName || 'Guest', 50, 204);

    doc.moveTo(50, 235).lineTo(545, 235).strokeColor('#dddddd').stroke();

    doc.y = 250;
    row(doc, 'Destination', destination);
    row(doc, 'Package', packageName);
    row(doc, 'Check-in', checkIn);
    row(doc, 'Check-out', checkOut);
    if (nights) row(doc, 'Nights', String(nights));

    doc.moveDown(0.5);
    doc.moveTo(50, doc.y).lineTo(545, doc.y).strokeColor('#dddddd').stroke();
    doc.moveDown(1);

    row(doc, 'Total package price', money(total), { size: 11 });
    row(doc, balanceDue > 0 ? 'Advance paid' : 'Amount paid', `- ${money(amountPaid)}`, { size: 11, color: '#16A34A' });

    doc.moveDown(0.2);
    doc.moveTo(295, doc.y).lineTo(545, doc.y).strokeColor('#0A0A0A').stroke();
    doc.moveDown(0.5);

    row(
      doc,
      balanceDue > 0 ? 'Balance due' : 'Status',
      balanceDue > 0 ? money(balanceDue) : 'Paid in full',
      { size: 13, color: '#B8860B' }
    );

    doc.moveDown(1.5);
    doc.fontSize(8.5).fillColor('#888888').text(
      balanceDue > 0
        ? `Amounts already paid are non-refundable. The remaining balance of ${money(balanceDue)} is payable before or at check-in.`
        : 'This amount is non-refundable once paid.',
      50,
      doc.y,
      { width: 495 }
    );

    doc.end();
  });
}
