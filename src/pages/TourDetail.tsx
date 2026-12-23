import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowLeft, Check, AlertTriangle,
  MapPin, Info
} from 'lucide-react';

import { DESTINATIONS, COMING_SOON } from '../data/destinationsData';
import SEO from '../components/SEO';
import CheckoutDialog from '../components/CheckoutDialog';
import PackageInfoDialog from '../components/PackageInfoDialog';
import { usePackagePrices } from '../hooks/usePackagePrices';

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

    return (
      <div className="bg-black min-h-screen flex items-center justify-center pt-24">
        <div className="max-w-md bg-white/5 rounded-2xl border border-white/10 p-8 space-y-4  text-center">
          {upcoming ? (
            <p className="text-xs font-mono uppercase tracking-widest text-[#D39E82]">Coming Soon</p>
          ) : (
            <AlertTriangle className="w-12 h-12 text-white mx-auto" />
          )}
          <h1 className="font-sans text-2xl font-normal text-white">{upcoming?.name ?? 'Destination Not Found'}</h1>
          <p className="text-sm text-white/60 leading-relaxed">
            {upcoming?.description ?? "We couldn't find the wilderness destination you are looking for."}
          </p>
          <Link
            to="/experiences"
            className="inline-flex items-center space-x-2 text-xs font-mono font-bold uppercase tracking-wider text-black bg-white px-6 py-3 rounded-full hover:bg-white/90 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Experiences</span>
          </Link>
        </div>
      </div>
    );
  }

  // Define dynamic structured schemas
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [
      {
        '@type': 'ListItem',
        'position': 1,
        'name': 'Home',
        'item': 'https://www.wildinn.in/'
      },
      {
        '@type': 'ListItem',
        'position': 2,
        'name': 'Experiences',
        'item': 'https://www.wildinn.in/experiences'
      },
      {
        '@type': 'ListItem',
        'position': 3,
        'name': destination.name,
        'item': `https://www.wildinn.in/experiences/${destination.id}`
      }
    ]
  };

  const destinationSchema = {
    '@context': 'https://schema.org',
    '@type': 'TouristDestination',
    'name': `${destination.name} Safari Experience`,
    'description': destination.description,
    'image': destination.heroImage,
    'touristType': 'Wildlife Enthusiasts, Photographers, Adventure Seekers',
    ...(['kabini', 'bandipur', 'masinagudi'].includes(destination.id) && { geo: {
      '@type': 'GeoCoordinates',
      'latitude': destination.id === 'kabini' ? '11.9212' : destination.id === 'bandipur' ? '11.6667' : '11.5333',
      'longitude': destination.id === 'kabini' ? '76.2736' : destination.id === 'bandipur' ? '76.6333' : '76.6167'
    } }),
  };

  const schemas = [breadcrumbSchema, destinationSchema];

  const handleEnquire = () => {
    navigate('/contact');
  };

  return (
    <div className="bg-black text-white min-h-screen font-sans selection:bg-[#D39E82] selection:text-black">
      <SEO 
        title={`${destination.name} Safari`}
        description={destination.description}
        ogImage={destination.heroImage}
        structuredData={schemas}
      />
      
      {/* 1. Hero Section */}
      <section className="relative w-full h-[60vh] min-h-[420px] sm:h-screen sm:min-h-[700px] flex items-end pb-10 sm:pb-24">
        <div className="absolute inset-0 z-0">
          <img
            src={destination.heroImage}
            alt={destination.name}
            loading="eager"
            fetchPriority="high"
            className={`w-full h-full object-cover ${(destination as any).imagePosition || 'object-center'}`}
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-6 sm:px-10 lg:px-16 xl:px-20">
          <Link to="/experiences" className="inline-flex items-center gap-2 text-white/90 hover:text-white text-xs font-mono tracking-widest uppercase mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span>All Destinations</span>
          </Link>
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-sans font-normal tracking-tight text-white mb-4">
            {destination.name}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-white/90 text-sm font-mono tracking-wider uppercase">
            <span className="flex items-center gap-2"><MapPin className="w-4 h-4" /> {destination.region ?? (destination.id === 'masai-mara' ? 'Kenya' : 'South India')}</span>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-20">

        {/* 2. Available Packages */}
        <section className="py-24">
          <div className="mb-12">
            <h2 className="text-3xl sm:text-4xl font-sans text-white mb-4">Available Packages</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {destination.packages
              .map((rawPkg: any) => withLivePrice(destination.id, rawPkg))
              .sort((a: any, b: any) => priceValue(a.price) - priceValue(b.price))
              .map((pkg: any, i: number) => {
              return (
              <div
                key={i}
                className="bg-[#121212] border border-white/10 p-8 rounded-[2rem] flex flex-col justify-between group hover:border-white/30 transition-colors"
              >
                <div>
                  <h4 className="text-xl font-sans text-white mb-2">{pkg.name}</h4>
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
                    className="inline-flex items-center justify-between w-full py-4 px-6 bg-white hover:bg-white/90 text-black rounded-full transition-colors cursor-pointer"
                  >
                    <span className="text-xs font-sans uppercase font-semibold tracking-wider">For Info</span>
                    <Info className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleEnquire}
                    className="w-full py-2 text-center text-[11px] font-mono uppercase tracking-wider text-white/45 hover:text-white/80 transition-colors cursor-pointer"
                  >
                    or enquire first
                  </button>
                </div>
              </div>
              );
            })}
          </div>
        </section>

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
