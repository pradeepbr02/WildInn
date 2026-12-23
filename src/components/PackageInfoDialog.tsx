import { AnimatePresence, motion } from 'motion/react';
import { X, Check, ArrowUpRight } from 'lucide-react';
import { stayImagesFor } from '../lib/stayImages';
import { StayGallery } from './CheckoutDialog';

interface ScheduleItem {
  time: string;
  activity: string;
}
interface ItineraryDay {
  day: string;
  schedule: ScheduleItem[];
}
interface Pkg {
  name: string;
  price: string;
  unit: string;
  duration: string;
  highlights?: string[];
  itinerary?: ItineraryDay[];
}
interface PackageInfoDialogProps {
  open: boolean;
  onClose: () => void;
  slug: string;
  destinationName: string;
  heroImage: string;
  pkg: Pkg | null;
  onBookNow: () => void;
}

export default function PackageInfoDialog({
  open,
  onClose,
  slug,
  destinationName,
  heroImage,
  pkg,
  onBookNow,
}: PackageInfoDialogProps) {
  if (!pkg) return null;
  const stayImages = stayImagesFor(slug, pkg.price || '');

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
            aria-label={`${pkg.name} — info`}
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
              </div>
            </div>

            {/* Right column */}
            <div className="flex h-full flex-col overflow-hidden">
              {/* Header */}
              <div className="flex items-start gap-4 border-b border-white/10 px-5 py-4 lg:px-8">
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-widest text-white/40">{destinationName}</p>
                  <h3 className="mt-0.5 font-sans text-lg text-white">{pkg.name}</h3>
                  <p className="text-[11px] text-white/45">{pkg.duration} · {pkg.unit} · {pkg.price}</p>
                </div>
                <button type="button" onClick={onClose} aria-label="Close" className="ml-auto rounded-md p-1 text-white/40 hover:text-white">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-5 lg:px-8">
                {stayImages && (
                  <div className="relative mb-6 h-56 w-full overflow-hidden rounded-xl bg-black sm:h-64 lg:hidden">
                    <StayGallery key={stayImages[0]} images={stayImages} className="absolute inset-0 h-full w-full" />
                  </div>
                )}

                {!!pkg.highlights?.length && (
                  <ul className="mb-6 flex flex-wrap gap-2">
                    {pkg.highlights.map((h, i) => (
                      <li key={i} className="flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-3 py-1.5 text-xs text-white/70">
                        <Check className="h-3 w-3 shrink-0 text-[#D4AF37]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {pkg.itinerary && pkg.itinerary.length > 0 ? (
                  <div>
                    <h4 className="mb-4 text-[11px] font-mono uppercase tracking-widest text-white/50">Day-by-Day Itinerary</h4>
                    <div className="space-y-6">
                      {pkg.itinerary.map((d, k) => (
                        <div key={k}>
                          <p className="mb-2 text-sm font-sans font-medium text-white/90">{d.day}</p>
                          <ul className="space-y-1.5 border-l border-white/10 pl-4">
                            {d.schedule.map((s, m) => (
                              <li key={m} className="flex gap-3 text-xs text-white/60 leading-relaxed">
                                <span className="shrink-0 w-24 text-white/40 font-mono">{s.time}</span>
                                <span>{s.activity}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-white/50">Itinerary details for this package are available on request — reach out and our team will walk you through it.</p>
                )}
              </div>

              {/* Sticky footer */}
              <div className="border-t border-white/10 px-5 py-4 lg:px-8">
                <button
                  type="button"
                  onClick={onBookNow}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3.5 text-sm font-semibold text-black transition-opacity hover:bg-white/90"
                >
                  Book &amp; Pay — {pkg.price}
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
