import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, Check, AlertCircle, Minus, Plus, Loader2, Tag, ShieldCheck, ChevronLeft, ChevronRight } from 'lucide-react';
import { formatINR, type QuoteBreakdown } from '../lib/money';
import { stayImagesFor } from '../lib/stayImages';

interface Pkg {
  name: string;
  price: string;
  unit: string;
  duration: string;
  highlights?: string[];
}
interface CheckoutDialogProps {
  open: boolean;
  onClose: () => void;
  slug: string;
  destinationName: string;
  heroImage: string;
  pkg: Pkg | null;
}

const RZP_SRC = 'https://checkout.razorpay.com/v1/checkout.js';

function loadRazorpay(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined') return resolve(false);
    if ((window as any).Razorpay) return resolve(true);
    const s = document.createElement('script');
    s.src = RZP_SRC;
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });
}

/** Destinations with a single fixed-date group departure — no date picker, dates are preset. */
const FIXED_DEPARTURE: Record<string, { checkIn: string; checkOut: string; label: string }> = {
  'masai-mara': { checkIn: '2026-12-26', checkOut: '2027-01-02', label: 'Fixed Departure: 26 Dec 2026 – 02 Jan 2027' },
};

const todayStr = () => new Date().toISOString().slice(0, 10);
const pad2 = (n: number) => String(n).padStart(2, '0');
const ymd = (d: Date) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;

/** Parse "2 Days • 1 Night" -> 1. The package price is quoted for this many nights. */
function nightsFromDuration(duration?: string): number {
  const m = /(\d+)\s*Night/i.exec(String(duration || ''));
  return m ? Math.max(1, parseInt(m[1], 10)) : 1;
}

/** Nights between two YYYY-MM-DD strings, or null if either is missing/invalid/non-positive. */
function nightsBetween(checkIn: string, checkOut: string): number | null {
  if (!checkIn || !checkOut) return null;
  const a = new Date(`${checkIn}T00:00:00`);
  const b = new Date(`${checkOut}T00:00:00`);
  if (Number.isNaN(a.getTime()) || Number.isNaN(b.getTime())) return null;
  const diff = Math.round((b.getTime() - a.getTime()) / 86400000);
  return diff > 0 ? diff : null;
}

type Step = 'dates' | 'details' | 'review' | 'processing' | 'success' | 'error';

export default function CheckoutDialog({ open, onClose, slug, destinationName, heroImage, pkg }: CheckoutDialogProps) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    checkIn: '',
    checkOut: '',
    specialRequests: '',
  });
  const [adults, setAdults] = useState(2);
  const [childrenUnder10, setChildrenUnder10] = useState(0);
  const [coupon, setCoupon] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState('');
  const [couponError, setCouponError] = useState('');
  const [apiQuote, setApiQuote] = useState<QuoteBreakdown | null>(null);
  const [step, setStep] = useState<Step>('dates');
  const [error, setError] = useState('');
  const [orderRef, setOrderRef] = useState('');
  const reqId = useRef(0);

  // Instant local estimate from the package price, so the form never shows ₹0
  // even if the booking API is unreachable. The API response overrides this
  // (authoritative amount + coupon validation).
  const baseNights = nightsFromDuration(pkg?.duration);
  const stayNights = nightsBetween(form.checkIn, form.checkOut) || baseNights;

  const localQuote = useMemo<QuoteBreakdown>(() => {
    const unitPrice = paiseFromLabel(pkg?.price || '');
    const halfPrice = Math.round(unitPrice / 2);
    const perHead = /per head/i.test(pkg?.unit || '');
    const perCouple = /per couple/i.test(pkg?.unit || '');
    const fullPriceCount = adults;
    const halfPriceCount = childrenUnder10;
    let qty: number;
    let base: number;
    if (perHead) {
      qty = fullPriceCount + halfPriceCount;
      base = unitPrice * fullPriceCount + halfPrice * halfPriceCount;
    } else if (perCouple) {
      qty = Math.max(1, Math.ceil((fullPriceCount + halfPriceCount) / 2));
      base = unitPrice * qty;
    } else {
      qty = 1;
      base = unitPrice;
    }
    if (stayNights !== baseNights) {
      base = Math.round((base * stayNights) / baseNights);
    }
    return {
      destination: destinationName,
      packageName: pkg?.name || '',
      unit: pkg?.unit || '',
      duration: pkg?.duration,
      nights: stayNights,
      baseNights,
      perHead,
      perCouple,
      adults,
      childrenUnder10,
      childrenOver10: 0,
      children: childrenUnder10,
      qty,
      unitPrice,
      halfPrice,
      fullPriceCount,
      halfPriceCount,
      baseAmount: base,
      coupon: null,
      discountAmount: 0,
      amount: base,
      currency: 'INR',
    };
  }, [pkg, adults, childrenUnder10, destinationName, stayNights, baseNights]);

  // Prefer the API quote only when it matches the current selection.
  const quote =
    apiQuote &&
    apiQuote.adults === adults &&
    apiQuote.childrenUnder10 === childrenUnder10 &&
    apiQuote.nights === stayNights
      ? apiQuote
      : localQuote;

  // Real stay photos only exist for a few destinations/tiers right now.
  const stayImages = useMemo(() => stayImagesFor(slug, pkg?.price || ''), [slug, pkg]);

  const fixedDeparture = FIXED_DEPARTURE[slug];

  // Reset when (re)opened.
  useEffect(() => {
    if (!open) return;
    setForm({
      name: '',
      email: '',
      phone: '',
      checkIn: fixedDeparture?.checkIn || '',
      checkOut: fixedDeparture?.checkOut || '',
      specialRequests: '',
    });
    setAdults(2);
    setChildrenUnder10(0);
    setCoupon('');
    setAppliedCoupon('');
    setCouponError('');
    setApiQuote(null);
    setStep('dates');
    setError('');
    setOrderRef('');
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open, pkg?.name]);

  // Live quote whenever counts / dates / applied coupon change.
  useEffect(() => {
    if (!open || !pkg) return;
    const id = ++reqId.current;
    fetch('/api/checkout/quote', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        slug,
        packageName: pkg.name,
        adults,
        childrenUnder10,
        childrenOver10: 0,
        coupon: appliedCoupon,
        checkIn: form.checkIn,
        checkOut: form.checkOut,
      }),
    })
      .then((r) => r.json().then((j) => ({ ok: r.ok, j })))
      .then(({ ok, j }) => {
        if (id !== reqId.current) return;
        if (ok) {
          setApiQuote(j);
          setCouponError('');
        } else if (appliedCoupon) {
          // Coupon rejected — drop it and fall back to the local price.
          setCouponError(couponMsg(j.error) || 'That coupon could not be applied.');
          setAppliedCoupon('');
        }
      })
      .catch(() => {
        if (id !== reqId.current) return;
        if (appliedCoupon) {
          setCouponError('Could not reach the booking service to check the coupon.');
          setAppliedCoupon('');
        }
      });
  }, [open, pkg, slug, adults, childrenUnder10, appliedCoupon, form.checkIn, form.checkOut]);

  if (!pkg) return null;

  const applyCoupon = () => {
    const c = coupon.trim().toUpperCase();
    setCouponError('');
    if (!c) return;
    setAppliedCoupon(c);
  };
  const removeCoupon = () => {
    setAppliedCoupon('');
    setCoupon('');
    setCouponError('');
  };

  const canContinueDates = !!form.checkIn && !!form.checkOut && form.checkOut > form.checkIn;
  const canContinueDetails =
    !!form.name.trim() && /.+@.+\..+/.test(form.email) && form.phone.trim().length >= 7;
  const canPay = canContinueDates && canContinueDetails && quote.amount > 0;

  const pay = async () => {
    if (!canPay) return;
    setStep('processing');
    setError('');
    try {
      const orderRes = await fetch('/api/checkout/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slug,
          packageName: pkg.name,
          adults,
          childrenUnder10,
          childrenOver10: 0,
          coupon: appliedCoupon,
          customer: form,
        }),
      });
      const order = await orderRes.json();
      if (!orderRes.ok) throw new Error(couponMsg(order.error) || 'Could not start the payment.');

      const markOrder = (status: 'failed' | 'abandoned') =>
        fetch('/api/checkout/mark', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ razorpay_order_id: order.order_id, status }),
        }).catch(() => {});

      const ok = await loadRazorpay();
      if (!ok || !(window as any).Razorpay) throw new Error('Could not load the payment window. Check your connection.');

      const rzp = new (window as any).Razorpay({
        key: order.key_id,
        order_id: order.order_id,
        amount: order.amount,
        currency: order.currency,
        name: 'Wild Inn',
        description: `${pkg.name} — ${destinationName}`,
        prefill: { name: form.name, email: form.email, contact: form.phone },
        notes: { slug, package: pkg.name },
        theme: { color: '#0A0A0A' },
        modal: {
          ondismiss: () => {
            markOrder('abandoned');
            setStep('review');
          },
        },
        handler: async (resp: any) => {
          setStep('processing');
          try {
            const vr = await fetch('/api/checkout/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(resp),
            });
            const vj = await vr.json();
            if (!vr.ok || !vj.ok) throw new Error('We could not confirm the payment. If money was deducted, contact us with your reference.');
            setOrderRef(order.order_id);
            setStep('success');
          } catch (e) {
            setError((e as Error).message);
            setStep('error');
          }
        },
      });
      rzp.on('payment.failed', (r: any) => {
        markOrder('failed');
        setError(r?.error?.description || 'The payment failed. No amount was charged.');
        setStep('error');
      });
      rzp.open();
      setStep('review');
    } catch (e) {
      setError((e as Error).message);
      setStep('error');
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] bg-[#0A0A0A]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Book ${pkg.name}`}
            className="grid h-full lg:grid-cols-[42%_1fr]"
          >
            {/* Left visual panel — desktop only */}
            <div className="relative hidden h-full overflow-hidden lg:block">
              {stayImages ? (
                <StayGallery key={stayImages[0]} images={stayImages} className="absolute inset-0 h-full w-full" />
              ) : (
                <img
                  src={heroImage}
                  alt={destinationName}
                  className="absolute inset-0 h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/40" />
              <div className="absolute bottom-0 left-0 right-0 p-10">
                <p className="text-xs font-mono uppercase tracking-widest text-white/60">{destinationName}</p>
                <h2 className="mt-2 font-sans text-4xl text-white">{pkg.name}</h2>
                <p className="mt-2 text-sm text-white/70">{pkg.duration} · {pkg.unit}</p>
                <p className="mt-4 font-mono text-2xl text-[#D4AF37]">{pkg.price}</p>
                {!!pkg.highlights?.length && (
                  <ul className="mt-5 space-y-1.5">
                    {pkg.highlights.map((h, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-white/70">
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* Right column */}
            <div className="flex h-full flex-col overflow-hidden">
              {/* Header */}
              <div className="flex items-start gap-4 border-b border-white/10 px-5 py-4 lg:px-8">
                <div className="lg:hidden">
                  <p className="text-[10px] font-mono uppercase tracking-widest text-white/40">{destinationName}</p>
                  <h3 className="mt-0.5 font-sans text-lg text-white">{pkg.name}</h3>
                  <p className="text-[11px] text-white/45">{pkg.duration} · {pkg.unit}</p>
                </div>
                <button type="button" onClick={onClose} aria-label="Close" className="ml-auto rounded-md p-1 text-white/40 hover:text-white">
                  <X className="h-5 w-5" />
                </button>
              </div>

              {step === 'success' ? (
                <div className="flex flex-1 flex-col items-center justify-center px-5 py-8 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
                    <Check className="h-8 w-8" />
                  </div>
                  <h4 className="mt-4 font-sans text-xl text-white">Payment received</h4>
                  <p className="mx-auto mt-2 max-w-xs text-xs leading-relaxed text-white/60">
                    Thank you. Your booking for <span className="text-white/90">{pkg.name}</span> is confirmed for{' '}
                    <span className="text-white/90">{formatDateRange(form.checkIn, form.checkOut)}</span> —{' '}
                    <span className="text-white/90">
                      {adults} adult{adults === 1 ? '' : 's'}
                      {childrenUnder10 > 0 ? `, ${childrenUnder10} child${childrenUnder10 === 1 ? '' : 'ren'} (under 10)` : ''}
                    </span>{' '}
                    — our team will reach out on <span className="text-white/90">{form.phone}</span> to finalise the details.
                  </p>
                  <p className="mt-3 font-mono text-[11px] text-white/40">Ref: {orderRef}</p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-6 rounded-full bg-white px-6 py-2.5 text-xs font-medium text-black"
                  >
                    Done
                  </button>
                </div>
              ) : step === 'error' ? (
                <div className="flex flex-1 flex-col items-center justify-center px-5 py-8 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-rose-500/10 text-rose-400">
                    <AlertCircle className="h-8 w-8" />
                  </div>
                  <h4 className="mt-4 font-sans text-lg text-white">Something went wrong</h4>
                  <p className="mx-auto mt-2 max-w-xs text-xs leading-relaxed text-white/60">{error}</p>
                  <button
                    type="button"
                    onClick={() => setStep('review')}
                    className="mt-6 rounded-full bg-white px-6 py-2.5 text-xs font-medium text-black"
                  >
                    Try again
                  </button>
                </div>
              ) : step === 'processing' ? (
                <div className="flex flex-1 flex-col items-center justify-center px-5 py-16 text-center">
                  <Loader2 className="mx-auto h-8 w-8 animate-spin text-[#D4AF37]" />
                  <p className="mt-4 text-xs text-white/50">Opening secure payment…</p>
                </div>
              ) : (
                <>
                  <StepIndicator step={step} />

                  <div className="flex-1 overflow-y-auto px-5 py-5 lg:px-8">
                    {step === 'dates' && (
                      <>
                        {stayImages && (
                          <div className="relative mb-4 h-56 w-full overflow-hidden rounded-xl bg-black sm:h-64 lg:hidden">
                            <StayGallery key={stayImages[0]} images={stayImages} className="absolute inset-0 h-full w-full" />
                          </div>
                        )}

                        {fixedDeparture ? (
                          <div className="rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/5 px-4 py-3.5">
                            <span className="block text-[10px] font-mono font-semibold uppercase tracking-wider text-[#D4AF37]/90">
                              Fixed Group Departure
                            </span>
                            <span className="mt-1 block text-sm text-white">{fixedDeparture.label}</span>
                            <span className="mt-1 block text-xs text-white/50">
                              This is a single fixed-date trip — no other dates are available.
                            </span>
                          </div>
                        ) : (
                          <>
                            <div className="grid grid-cols-2 gap-3">
                              <div
                                className={`rounded-xl border px-3 py-2.5 ${
                                  !form.checkIn ? 'border-[#D4AF37]/50 bg-[#D4AF37]/5' : 'border-white/10 bg-white/5'
                                }`}
                              >
                                <span className="block text-[10px] font-mono font-semibold uppercase tracking-wider text-white/45">
                                  Check-in
                                </span>
                                <span className="text-sm text-white">{form.checkIn ? formatDate(form.checkIn) : 'Select date'}</span>
                              </div>
                              <div
                                className={`rounded-xl border px-3 py-2.5 ${
                                  form.checkIn && !form.checkOut ? 'border-[#D4AF37]/50 bg-[#D4AF37]/5' : 'border-white/10 bg-white/5'
                                }`}
                              >
                                <span className="block text-[10px] font-mono font-semibold uppercase tracking-wider text-white/45">
                                  Check-out
                                </span>
                                <span className="text-sm text-white">{form.checkOut ? formatDate(form.checkOut) : 'Select date'}</span>
                              </div>
                            </div>

                            <Calendar
                              checkIn={form.checkIn}
                              checkOut={form.checkOut}
                              onSelect={(d) => {
                                if (!form.checkIn || form.checkOut) {
                                  setForm({ ...form, checkIn: d, checkOut: '' });
                                } else if (d <= form.checkIn) {
                                  setForm({ ...form, checkIn: d, checkOut: '' });
                                } else {
                                  setForm({ ...form, checkOut: d });
                                }
                              }}
                            />
                          </>
                        )}

                      <div className="mt-4 space-y-3">
                        <Counter label="Adults" value={adults} min={1} onChange={setAdults} />
                        <Counter
                          label="Children below 10 years"
                          hint="50% price"
                          value={childrenUnder10}
                          min={0}
                          onChange={setChildrenUnder10}
                        />
                      </div>
                    </>
                  )}

                  {step === 'details' && (
                    <div className="grid grid-cols-1 gap-3">
                      <Field label="Full name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} placeholder="Your name" />
                      <div className="grid grid-cols-2 gap-3">
                        <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} placeholder="you@email.com" />
                        <Field label="Phone" type="tel" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} placeholder="+91…" />
                      </div>
                      <p className="rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-xs text-white/60">
                        Standard check-in <span className="text-white/85">12:00 PM</span> · check-out{' '}
                        <span className="text-white/85">11:00 AM</span> the next day.
                      </p>
                      <label className="block">
                        <span className="mb-1 block text-[10px] font-mono font-semibold uppercase tracking-wider text-white/45">
                          Special requests (optional)
                        </span>
                        <textarea
                          value={form.specialRequests}
                          onChange={(e) => setForm({ ...form, specialRequests: e.target.value })}
                          placeholder="Anniversary, dietary needs, anything else we should know…"
                          rows={3}
                          className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-white/30 focus:outline-none"
                        />
                      </label>
                    </div>
                  )}

                  {step === 'review' && (
                    <>
                      <div className="space-y-1 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-xs">
                        <Row
                          label="Stay"
                          value={`${formatDateRange(form.checkIn, form.checkOut)} · ${quote.nights} night${quote.nights === 1 ? '' : 's'}`}
                          muted
                        />
                        <Row
                          label="Travellers"
                          value={`${adults} adult${adults === 1 ? '' : 's'}${quote.children > 0 ? ` + ${quote.children} child${quote.children === 1 ? '' : 'ren'}` : ''}`}
                          muted
                        />
                        <Row label="Guest" value={form.name || '—'} muted />
                        {!!pkg.highlights?.length && (
                          <div className="mt-2 flex flex-wrap gap-1.5 pt-1">
                            {pkg.highlights.map((h, k) => (
                              <span key={k} className="rounded-full bg-white/5 px-2.5 py-1 text-[10px] text-white/60">
                                {h}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Coupon */}
                      <div className="mt-4">
                        <label className="mb-1 block text-[10px] font-mono font-semibold uppercase tracking-wider text-white/45">Coupon code</label>
                        {appliedCoupon ? (
                          <div className="flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2.5">
                            <span className="flex items-center gap-2 text-xs text-emerald-300">
                              <Tag className="h-3.5 w-3.5" />
                              {appliedCoupon} applied{quote.coupon ? ` — ${quote.coupon.percent}% off` : ''}
                            </span>
                            <button type="button" onClick={removeCoupon} className="text-emerald-300/70 hover:text-emerald-200">
                              <X className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ) : (
                          <div className="flex gap-2">
                            <input
                              value={coupon}
                              onChange={(e) => setCoupon(e.target.value.toUpperCase())}
                              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), applyCoupon())}
                              placeholder="e.g. WILDND@10"
                              className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-white/30 focus:outline-none"
                            />
                            <button
                              type="button"
                              onClick={applyCoupon}
                              className="shrink-0 rounded-xl border border-white/15 bg-white/5 px-4 text-xs font-medium text-white/80 hover:bg-white/10"
                            >
                              Apply
                            </button>
                          </div>
                        )}
                        {couponError && <p className="mt-1.5 text-[11px] text-rose-400">{couponError}</p>}
                      </div>

                      {/* Summary */}
                      <div className="mt-5 space-y-1.5 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm">
                        {quote.perHead && quote.halfPriceCount > 0 ? (
                          <>
                            <Row
                              label={`${formatINR(quote.unitPrice)} × ${quote.fullPriceCount} adult${quote.fullPriceCount === 1 ? '' : 's'}${quote.nights > 1 ? ` × ${quote.nights} nights` : ''}`}
                              value={formatINR(Math.round((quote.unitPrice * quote.fullPriceCount * quote.nights) / quote.baseNights))}
                              muted
                            />
                            <Row
                              label={`${formatINR(quote.halfPrice)} × ${quote.halfPriceCount} (child <10, 50%)${quote.nights > 1 ? ` × ${quote.nights} nights` : ''}`}
                              value={formatINR(Math.round((quote.halfPrice * quote.halfPriceCount * quote.nights) / quote.baseNights))}
                              muted
                            />
                          </>
                        ) : (
                          <Row
                            label={`${formatINR(quote.unitPrice)}${quote.qty > 1 ? ` × ${quote.qty}${quote.perCouple ? ' couples' : ''}` : ''}${quote.nights > 1 ? ` × ${quote.nights} nights` : ''}`}
                            value={formatINR(quote.baseAmount)}
                            muted
                          />
                        )}
                        {quote.coupon && quote.discountAmount > 0 && (
                          <Row
                            label={`Coupon ${quote.coupon.code} (−${quote.coupon.percent}%)`}
                            value={`− ${formatINR(quote.discountAmount)}`}
                            accent
                          />
                        )}
                        <div className="my-1 h-px bg-white/10" />
                        <Row label="Total payable" value={formatINR(quote.amount)} bold />
                      </div>

                      <div className="mt-4 space-y-2">
                        <p className="flex items-start gap-1.5 text-[11px] text-amber-400/90">
                          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                          <span>This amount is non-refundable once paid.</span>
                        </p>
                        <details className="rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2">
                          <summary className="cursor-pointer select-none text-[11px] font-mono uppercase tracking-wider text-white/50 hover:text-white/80">
                            Terms &amp; Conditions
                          </summary>
                          <ul className="mt-2 space-y-1.5 text-[11px] leading-relaxed text-white/50">
                            <li>• Full payment confirms your booking and is non-refundable.</li>
                            <li>• Date changes may be accommodated subject to availability, at management's discretion.</li>
                            <li>• Safari timings and inclusions follow the property's schedule and forest department regulations.</li>
                            <li>• Valid photo ID is required at check-in for all guests.</li>
                          </ul>
                        </details>
                      </div>
                    </>
                  )}
                </div>

                {/* Sticky total + nav */}
                <div className="border-t border-white/10 px-5 py-4">
                  {step !== 'dates' && (
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-[11px] uppercase tracking-wider text-white/40">Total payable</span>
                      <span className="font-mono text-sm text-[#D4AF37]">{formatINR(quote.amount)}</span>
                    </div>
                  )}
                  <div className="flex gap-2">
                    {step !== 'dates' && (
                      <button
                        type="button"
                        onClick={() => setStep(step === 'review' ? 'details' : 'dates')}
                        className="rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-medium text-white/80 hover:bg-white/10"
                      >
                        Back
                      </button>
                    )}
                    {step === 'dates' && (
                      <button
                        type="button"
                        onClick={() => setStep('details')}
                        disabled={!canContinueDates}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3.5 text-sm font-semibold text-black transition-opacity disabled:opacity-40"
                      >
                        Continue
                      </button>
                    )}
                    {step === 'details' && (
                      <button
                        type="button"
                        onClick={() => setStep('review')}
                        disabled={!canContinueDetails}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3.5 text-sm font-semibold text-black transition-opacity disabled:opacity-40"
                      >
                        Continue
                      </button>
                    )}
                    {step === 'review' && (
                      <button
                        type="button"
                        onClick={pay}
                        disabled={!canPay}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3.5 text-sm font-semibold text-black transition-opacity disabled:opacity-40"
                      >
                        Pay {formatINR(quote.amount)} now
                      </button>
                    )}
                  </div>
                  {step === 'review' && (
                    <p className="mt-2.5 flex items-center justify-center gap-1.5 text-[10px] text-white/35">
                      <ShieldCheck className="h-3 w-3" /> Secured by Razorpay
                    </p>
                  )}
                </div>
                </>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- small presentational helpers ---------- */

const STEPS: { key: Step; label: string }[] = [
  { key: 'dates', label: 'Dates' },
  { key: 'details', label: 'Details' },
  { key: 'review', label: 'Review' },
];

function StepIndicator({ step }: { step: Step }) {
  const activeIdx = STEPS.findIndex((s) => s.key === step);
  return (
    <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3">
      {STEPS.map((s, i) => {
        const done = i < activeIdx;
        const active = i === activeIdx;
        return (
          <div key={s.key} className="flex flex-1 items-center gap-2">
            <div className="flex items-center gap-1.5">
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-mono ${
                  done
                    ? 'bg-[#D4AF37] text-black'
                    : active
                      ? 'border border-[#D4AF37] text-[#D4AF37]'
                      : 'border border-white/15 text-white/35'
                }`}
              >
                {done ? <Check className="h-3 w-3" /> : i + 1}
              </span>
              <span className={`text-[10px] uppercase tracking-wider ${active ? 'text-white/90' : 'text-white/35'}`}>
                {s.label}
              </span>
            </div>
            {i < STEPS.length - 1 && <div className={`h-px flex-1 ${done ? 'bg-[#D4AF37]/60' : 'bg-white/10'}`} />}
          </div>
        );
      })}
    </div>
  );
}

const WEEKDAY_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

/** Flight/hotel-booking-style single-month calendar. Past dates are disabled; clicking picks check-in then check-out. */
function Calendar({
  checkIn,
  checkOut,
  onSelect,
}: {
  checkIn: string;
  checkOut: string;
  onSelect: (date: string) => void;
}) {
  const today = todayStr();
  const [viewDate, setViewDate] = useState(() => {
    const base = checkIn ? new Date(`${checkIn}T00:00:00`) : new Date();
    return new Date(base.getFullYear(), base.getMonth(), 1);
  });

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstWeekday = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();
  const monthLabel = viewDate.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });

  const now = new Date();
  const canGoPrev = new Date(year, month, 1) > new Date(now.getFullYear(), now.getMonth(), 1);

  const cells: (string | null)[] = [];
  for (let i = 0; i < firstWeekday; i++) cells.push(null);
  for (let d = 1; d <= totalDays; d++) cells.push(ymd(new Date(year, month, d)));

  return (
    <div className="mt-3 rounded-xl border border-white/10 bg-white/[0.03] p-3">
      <div className="mb-2 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setViewDate(new Date(year, month - 1, 1))}
          disabled={!canGoPrev}
          aria-label="Previous month"
          className="flex h-7 w-7 items-center justify-center rounded-md text-white/60 hover:bg-white/10 disabled:opacity-20"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <span className="text-xs font-medium text-white/85">{monthLabel}</span>
        <button
          type="button"
          onClick={() => setViewDate(new Date(year, month + 1, 1))}
          aria-label="Next month"
          className="flex h-7 w-7 items-center justify-center rounded-md text-white/60 hover:bg-white/10"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className="mb-1 grid grid-cols-7 gap-1">
        {WEEKDAY_LABELS.map((d, i) => (
          <div key={i} className="flex h-6 items-center justify-center text-[10px] font-mono uppercase text-white/35">
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {cells.map((d, i) => {
          if (!d) return <div key={i} />;
          const past = d < today;
          const isCheckIn = d === checkIn;
          const isCheckOut = d === checkOut;
          const inRange = !!checkIn && !!checkOut && d > checkIn && d < checkOut;
          const isToday = d === today;
          return (
            <button
              key={i}
              type="button"
              disabled={past}
              onClick={() => onSelect(d)}
              className={`relative flex h-8 items-center justify-center rounded-full text-xs transition-colors ${
                past
                  ? 'cursor-not-allowed text-white/15'
                  : isCheckIn || isCheckOut
                    ? 'bg-[#D4AF37] font-semibold text-black'
                    : inRange
                      ? 'bg-[#D4AF37]/15 text-white'
                      : 'text-white/75 hover:bg-white/10'
              }`}
            >
              {parseInt(d.slice(-2), 10)}
              {isToday && !isCheckIn && !isCheckOut && (
                <span className="absolute bottom-1 h-1 w-1 rounded-full bg-[#D4AF37]" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** Swipeable/arrow-driven photo carousel of real stay photos, like a room-booking gallery. `className` sizes/positions the container. */
export function StayGallery({ images, className }: { key?: string; images: string[]; className?: string }) {
  const [idx, setIdx] = useState(0);
  const go = (n: number) => setIdx((v) => (v + n + images.length) % images.length);

  return (
    <div className={`relative overflow-hidden ${className || ''}`}>
      <div
        className="flex h-full w-full touch-pan-y transition-transform duration-300 ease-out"
        style={{ transform: `translateX(-${idx * 100}%)` }}
      >
        {images.map((src, i) => (
          <img
            key={i}
            src={encodeURI(src)}
            alt=""
            loading={i === 0 ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer"
            className="h-full w-full shrink-0 bg-black object-contain"
          />
        ))}
      </div>

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous photo"
            className="absolute left-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm hover:bg-black/60"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next photo"
            className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm hover:bg-black/60"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <div className="absolute top-3 left-1/2 flex -translate-x-1/2 gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIdx(i)}
                aria-label={`Photo ${i + 1}`}
                className={`h-1.5 rounded-full transition-all ${i === idx ? 'w-4 bg-white' : 'w-1.5 bg-white/50'}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
  min,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  min?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-[10px] font-mono font-semibold uppercase tracking-wider text-white/45">{label}</span>
      <input
        type={type}
        value={value}
        min={min}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-white/30 focus:outline-none [color-scheme:dark]"
      />
    </label>
  );
}

function Counter({
  label,
  hint,
  value,
  min,
  onChange,
}: {
  label: string;
  hint?: string;
  value: number;
  min: number;
  onChange: (n: number) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
      <span className="min-w-0">
        <span className="block text-xs text-white/80">{label}</span>
        {hint && <span className="block text-[10px] text-white/40">{hint}</span>}
      </span>
      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          className="flex h-7 w-7 items-center justify-center rounded-md bg-white/5 text-white disabled:opacity-20"
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
        <span className="w-5 text-center font-mono text-sm text-white">{value}</span>
        <button
          type="button"
          onClick={() => onChange(value + 1)}
          className="flex h-7 w-7 items-center justify-center rounded-md bg-white/5 text-white"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

function Row({ label, value, bold, muted, accent }: { label: string; value: string; bold?: boolean; muted?: boolean; accent?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className={`${muted ? 'text-white/50' : accent ? 'text-emerald-400' : 'text-white/70'} text-xs`}>{label}</span>
      <span className={`${bold ? 'text-base font-semibold text-white' : accent ? 'text-emerald-400' : 'text-white/80'} text-sm`}>{value}</span>
    </div>
  );
}

function paiseFromLabel(price: string): number {
  return Math.round(Number(String(price).replace(/[^\d.]/g, '')) * 100) || 0;
}

function formatDate(s: string): string {
  if (!s) return '';
  return new Date(s + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

function formatDateRange(checkIn: string, checkOut: string): string {
  if (!checkIn || !checkOut) return '';
  return `${formatDate(checkIn)} – ${formatDate(checkOut)}`;
}

function couponMsg(code: string): string {
  switch (code) {
    case 'coupon_invalid':
      return 'That coupon code is not valid.';
    case 'coupon_exhausted':
      return 'That coupon has reached its usage limit.';
    case 'package_not_found':
      return 'This package is not available for online booking.';
    case 'payments_not_configured':
      return 'Online payments are not available yet. Please contact us to book.';
    default:
      return '';
  }
}
