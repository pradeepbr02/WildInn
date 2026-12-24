import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Check, MapPin, Info } from 'lucide-react';

import { DESTINATIONS, COMING_SOON } from '../data/destinationsData';
import CheckoutDialog from '../components/CheckoutDialog';
import PackageInfoDialog from '../components/PackageInfoDialog';
import TripPlanning from '../components/TripPlanning';
import ResponsivePhoto from '../components/ResponsivePhoto';
import { usePackagePrices } from '../hooks/usePackagePrices';
import NotFound from './NotFound';

const priceValue = (price: string) => Number(String(price).replace(/[^\d]/g, '')) || 0;

/** Verified real lion photography — only shown on the Masai Mara page. */
const LION_GALLERY = [
  { src: 'https://images.unsplash.com/photo-1516642499105-492ff3ac521b?auto=format&fit=crop&w=1000&q=80', caption: 'A male lion patrols the open grassland at dawn' },
  { src: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=1000&q=80', caption: 'On the move through the Mara\'s golden grass' },
  { src: 'https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?auto=format&fit=crop&w=1000&q=80', caption: 'The king of the savannah, at rest' },
  { src: 'https://images.unsplash.com/photo-1511216113906-8f57bb83e776?auto=format&fit=crop&w=1000&q=80', caption: 'Eye to eye with Africa\'s apex predator' },
];

export default function TourDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const destination = DESTINATIONS.find(d => d.id === slug);
  const [checkoutPkg, setCheckoutPkg] = useState<any>(null);
  const [infoPkg, setInfoPkg] = useState<any>(null);
  const { withLivePrice } = usePackagePrices();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!destination) {
    const upcoming = COMING_SOON.find(d => d.id === slug);
    if (!upcoming) return <NotFound />;

    return (
      <section className="mx-auto w-full max-w-6xl px-6 pb-16 pt-28 sm:px-10 sm:pt-36">
        <Link to="/experiences" className="mb-6 inline-flex items-center gap-2 text-sm text-white/70 hover:text-white">
          <ArrowLeft className="h-4 w-4" />
          All Safari Experiences
        </Link>
        <div className="mb-12 grid overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 md:grid-cols-2">
          <ResponsivePhoto
            src={upcoming.heroImage}
            alt={upcoming.name}
            className={`aspect-[4/3] md:h-full w-full object-cover ${upcoming.imagePosition}`}
            fetchPriority="high"
          />
          <div className="flex flex-col justify-center gap-4 p-6 sm:p-10">
            <p className="text-xs font-mono uppercase tracking-widest text-[#D39E82]">Coming Soon</p>
            <h1 className="text-3xl font-normal text-white sm:text-5xl">{upcoming.name}{slug === 'brt' && ' Safari Guide'}</h1>
            <p className="leading-relaxed text-white/90">{upcoming.description}</p>
            <p className="leading-relaxed text-white/80">{upcoming.planningNote}</p>
            <Link to="/experiences/kabini" className="mt-2 w-fit text-sm font-medium text-white underline underline-offset-4">
              Explore available Kabini safari packages
            </Link>
          </div>
        </div>
        <TripPlanning slug={upcoming.id} />
      </section>
    );
  }

  const handleEnquire = () => {
    navigate('/contact');
  };

  return (
    <div className="bg-black text-white min-h-screen font-sans selection:bg-[#D39E82] selection:text-black">
      {/* 1. Hero Section */}
      <section className="relative w-full min-h-[max(420px,60svh)] md:min-h-[85svh] flex items-end pt-28 pb-10 md:pb-24">
        <div className="absolute inset-0 z-0">
          <ResponsivePhoto
            src={destination.heroImage}
            alt={destination.name}
            loading="eager"
            fetchPriority="high"
            className={`w-full h-full object-cover ${(destination as any).imagePosition || 'object-center'}`}
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/40" />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-6 sm:px-10 lg:px-16 xl:px-20">
          <Link to="/experiences" className="inline-flex items-center gap-2 text-white/90 hover:text-white text-xs font-mono tracking-widest uppercase mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span>All Destinations</span>
          </Link>
          <h1 className="text-[clamp(2rem,9vw,4rem)] leading-[1.08] lg:text-8xl font-sans font-normal tracking-tight text-white mb-4">
            {destination.id === 'kabini' ? 'Kabini Safari Packages' : destination.name}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-white/90 text-sm font-mono tracking-wider uppercase">
            <span className="flex items-center gap-2"><MapPin className="w-4 h-4" /> {destination.region ?? (destination.id === 'masai-mara' ? 'Kenya' : 'South India')}</span>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-20">

        {/* 2. Available Packages */}
        <section className="py-10 sm:py-16">
          <div className="mb-8 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-sans text-white mb-4">Available Packages</h2>
            <p className="max-w-3xl text-base leading-relaxed text-white/80">
              {destination.planningNote ?? destination.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {destination.packages
              .map((rawPkg: any) => withLivePrice(destination.id, rawPkg))
              .sort((a: any, b: any) => priceValue(a.price) - priceValue(b.price))
              .map((pkg: any, i: number) => {
              return (
              <div
                key={i}
                className="bg-[#121212] border border-white/10 p-6 sm:p-8 rounded-[2rem] flex flex-col justify-between group hover:border-white/30 transition-colors"
              >
                <div>
                  <h3 className="text-xl font-sans text-white mb-2">{pkg.name}</h3>
                  <p className="text-[11px] font-mono uppercase tracking-widest text-white/50 mb-6">{pkg.duration}</p>

                  <div className="mb-8">
                    <span className="text-3xl font-sans text-white">{pkg.price}</span>
                    <span className="text-sm text-white/50 ml-2">/ {pkg.unit}</span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {pkg.highlights.map((highlight: string, j: number) => (
                      <li key={j} className="flex items-center gap-3 text-sm text-white/70">
                        <Check className="w-4 h-4 text-[#D39E82] shrink-0" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <button
                    onClick={() => setInfoPkg(pkg)}
                    aria-label={`View details for ${pkg.name}`}
                    className="inline-flex items-center justify-between w-full py-4 px-6 bg-white hover:bg-white/90 text-black rounded-full transition-colors cursor-pointer"
                  >
                    <span className="text-xs font-sans uppercase font-semibold tracking-wider">View details</span>
                    <Info className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleEnquire}
                    className="w-full min-h-11 py-2 text-center text-xs font-mono uppercase tracking-wider text-white/70 hover:text-white transition-colors cursor-pointer"
                  >
                    or enquire first
                  </button>
                </div>
              </div>
              );
            })}
          </div>
        </section>

        <TripPlanning slug={destination.id} />

        {/* Big Cats of the Mara — Masai Mara only */}
        {destination.id === 'masai-mara' && (
          <section className="pb-24">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7 }}
              className="mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-sans text-white mb-4">The Big Cats of the Mara</h2>
              <p className="text-white/60 max-w-2xl">
                The Masai Mara holds one of the densest lion populations left in Africa. Expect close, unhurried
                encounters on game drives through the reserve.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {LION_GALLERY.map((lion, i) => (
                <motion.div
                  key={lion.src}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.6, delay: i * 0.12 }}
                  className="group relative aspect-[3/4] rounded-3xl overflow-hidden bg-[#121212]"
                >
                  <motion.img
                    src={lion.src}
                    alt={lion.caption}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover"
                    animate={{ scale: [1, 1.06, 1] }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: i * 0.6 }}
                    whileHover={{ scale: 1.15 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/5 to-transparent" />
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.12 + 0.3 }}
                    className="absolute bottom-4 left-4 right-4 text-xs sm:text-sm text-white/90 font-sans leading-snug"
                  >
                    {lion.caption}
                  </motion.p>
                </motion.div>
              ))}
            </div>
          </section>
        )}
      </div>

      <PackageInfoDialog
        open={!!infoPkg}
        onClose={() => setInfoPkg(null)}
        slug={destination.id}
        destinationName={destination.name}
        heroImage={destination.heroImage}
        pkg={infoPkg}
        onBookNow={() => {
          setCheckoutPkg(infoPkg);
          setInfoPkg(null);
        }}
      />

      <CheckoutDialog
        open={!!checkoutPkg}
        onClose={() => setCheckoutPkg(null)}
        slug={destination.id}
        destinationName={destination.name}
        heroImage={destination.heroImage}
        pkg={checkoutPkg}
      />
    </div>
  );
}
