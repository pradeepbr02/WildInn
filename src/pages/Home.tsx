import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { DESTINATIONS } from '../data/destinationsData';
import { EXPEDITION_NAME } from '../lib/brand';
import ScenicVideo from '../components/ScenicVideo';
import ResponsivePhoto, { backwatersPoster, heroPoster } from '../components/ResponsivePhoto';

const safariPlanningLinks = [
  { slug: 'kabini', name: 'Kabini safari packages', detail: 'Nagarahole National Park, Karnataka' },
  { slug: 'bandipur', name: 'Bandipur jungle stays', detail: 'Bandipur Tiger Reserve, Karnataka' },
  { slug: 'masinagudi', name: 'Masinagudi stays', detail: 'Near Mudumalai Tiger Reserve, Tamil Nadu' },
  { slug: 'brt', name: 'BRT Tiger Reserve', detail: 'BR Hills, Karnataka', comingSoon: true },
];

export default function Home() {
  return (
    <div id="home-page-container" className="space-y-0 bg-black text-white">
      {/* SECTION A: Hero (Bottom-Aligned Content to Unobstruct Center) */}
      <section 
        id="hero-section" 
        className="relative w-full min-h-[100svh] flex items-end justify-start overflow-hidden pt-36 md:pt-40 pb-28 md:pb-24 px-6 sm:px-12 md:px-16 lg:px-24"
      >
        <ScenicVideo
          film="hero-safari"
          label="safari video"
          poster={heroPoster}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-black/35 pointer-events-none" />

        {/* Bottom-Aligned Content Overlay */}
        <div className="relative z-20 w-full max-w-7xl mx-auto flex flex-col md:flex-row md:items-end md:justify-between gap-8 md:gap-12">
          
          {/* Text Content */}
          <div className="space-y-4 max-w-2xl text-left">
            <span className="inline-block bg-white/10 text-white/95 border border-white/20 text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full backdrop-blur-xs">
              Premium Wilderness Safaris
            </span>
            <h1 className="font-sans text-balance text-[clamp(2rem,8vw,3rem)] md:text-[52px] lg:text-[64px] font-normal tracking-tight leading-[1.1] text-white">
              Wild Inn Safaris in South India
            </h1>
            <p className="text-white/95 text-base leading-relaxed font-sans max-w-xl">
              Choose a guided Kabini safari, a forest stay in Bandipur or a quiet weekend in Masinagudi near Mudumalai Tiger Reserve.
            </p>
          </div>
          
          {/* CTA Buttons - Stacked nicely or aligned to the right side */}
          <div className="flex flex-col sm:flex-row md:flex-col gap-3 shrink-0">
            <Link
              id="hero-secondary-cta"
              to="/experiences"
              className="bg-white text-black hover:bg-neutral-100 active:scale-95 transition-all px-8 py-4 rounded-full text-xs sm:text-sm font-sans font-medium text-center hover:scale-[1.02]"
            >
              Explore safari packages
            </Link>
          </div>

        </div>
      </section>

      {/* SECTION A2: Masai Mara — now live */}
      <section
        id="masai-mara-live"
        className="w-full bg-black flex flex-col justify-center mt-[10px] py-16 lg:py-24"
      >
        <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-20">
          <div className="group relative rounded-[2.2rem] overflow-hidden min-h-[280px] sm:min-h-[380px] aspect-[16/12] sm:aspect-[16/9] lg:aspect-[16/7.5] w-full bg-charcoal">
            <ResponsivePhoto
              src="/masai-mara.webp"
              alt="Masai Mara, Kenya — big cats in the golden savannah"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover object-[60%_38%] sm:object-[center_42%] select-none transition-transform duration-700 group-hover:scale-[1.03]"
            />

            {/* Legibility overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/40 pointer-events-none" />

            {/* Now Live pill — top corner */}
            <span className="absolute top-6 left-6 sm:top-10 sm:left-10 lg:top-14 lg:left-14 z-10 inline-flex items-center gap-2 bg-white/10 text-white/95 border border-white/20 text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full backdrop-blur-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D39E82]" />
              Now Live
            </span>

            {/* Content */}
            <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-10 lg:p-14">
              <h2 className="font-sans text-[30px] sm:text-[40px] md:text-[48px] lg:text-[54px] font-normal tracking-tight leading-[1.1] text-white max-w-2xl">
                Masai Mara, Kenya
              </h2>
              <p className="hidden sm:block text-white/80 text-xs sm:text-sm md:text-base leading-relaxed font-sans font-light max-w-xl mt-3">
                Our first journey beyond South India. The great migration, big cats on the open plains, and Wild Inn's signature curation — 7 days, 6 nights, fixed departure 26 Dec – 02 Jan.
              </p>
              <div className="mt-6 flex items-center gap-3">
                <Link
                  id="masai-mara-book-cta"
                  to="/experiences/masai-mara"
                  className="inline-flex items-center gap-2 bg-white text-black hover:bg-neutral-100 active:scale-95 transition-all px-4 sm:px-7 py-3.5 rounded-full text-xs sm:text-sm font-sans font-medium w-fit hover:scale-[1.02]"
                >
                  Book Now
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  id="masai-mara-enquire-cta"
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-white/10 text-white border border-white/20 hover:bg-white/20 active:scale-95 transition-all px-4 sm:px-7 py-3.5 rounded-full text-xs sm:text-sm font-sans font-medium w-fit backdrop-blur-xs"
                >
                  Enquire
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION C: Experiences listings ("Our Experiences") */}
      <section 
        id="our-tours" 
        className="w-full bg-black flex flex-col justify-center py-16"
      >
        <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-20">
          
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
            <div>
              <div className="bg-white/10 px-4 py-2 rounded-full text-[11px] font-sans font-medium text-white w-fit mb-6 border border-white/5  cursor-default">
                Our Experiences
              </div>
              <h2 className="font-sans text-[32px] sm:text-[38px] md:text-[42px] lg:text-[46px] leading-[1.1] tracking-tight text-white font-normal max-w-2xl">
                Explore South India with {EXPEDITION_NAME}
              </h2>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <Link 
                to="/experiences" 
                className="bg-white text-black hover:bg-white/90 transition-colors px-6 py-3.5 rounded-full text-xs sm:text-sm font-sans font-medium"
              >
                See All Experiences
              </Link>
              <Link 
                to="/experiences"
                aria-label="See all safari experiences"
                className="w-12 h-12 rounded-full bg-white/10 border border-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-transform hover:scale-105"
              >
                <ArrowUpRight className="w-5 h-5 text-white" />
              </Link>
            </div>
          </div>

          {/* Cards list */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {DESTINATIONS.slice(0, 3).map((dest) => (
              <Link
                key={dest.id}
                to={`/experiences/${dest.id}`}
                className="group relative block rounded-[2.2rem] overflow-hidden aspect-[3/4.2] w-full bg-charcoal  transition-transform duration-500 hover:-translate-y-1.5"
              >
                {/* Image */}
                <ResponsivePhoto
                  referrerPolicy="no-referrer"
                  src={dest.heroImage}
                  alt={dest.name}
                  loading="lazy"
                  className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                    (dest as any).imagePosition || 'object-center'
                  }`}
                />
                
                {/* Top right circle button with arrow ↗ */}
                <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center  absolute top-6 right-6 transition-transform duration-300 group-hover:scale-105">
                  <ArrowUpRight className="w-4 h-4 text-black" />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent" />

                {/* Left/Bottom title & details */}
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <h3 className="font-sans text-[25px] font-medium leading-snug text-white mb-1.5">
                    {dest.id === 'kabini' ? 'Kabini Safari' : dest.name}
                  </h3>
                  <p className="text-white/70 text-xs font-sans leading-snug mb-3 line-clamp-2">
                    {dest.description}
                  </p>
                  <p className="text-[#D39E82] text-[11px] font-sans font-semibold tracking-wider uppercase flex items-center gap-2">
                    {dest.packages.length} Experiences
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="safari-planning-heading" className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="grid gap-6 rounded-[1.75rem] border border-white/10 bg-[#101010] p-5 sm:gap-8 sm:p-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:items-center lg:gap-14 lg:p-12">
          <div>
            <h2 id="safari-planning-heading" className="text-balance text-3xl font-normal leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Plan a South India Safari
            </h2>
            <p className="mt-3 max-w-sm text-pretty text-sm leading-relaxed text-white/75 sm:text-base">
              Compare safari destinations and get help planning your trip from Bengaluru, Mysuru or Chennai.
            </p>
            <Link
              to="/contact"
              className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-sm font-medium hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Get help planning
              <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
            </Link>
          </div>
          <ul className="divide-y divide-white/10 rounded-2xl border border-white/10">
            {safariPlanningLinks.map(({ slug, name, detail, comingSoon }) => (
              <li key={slug}>
                <Link
                  to={`/experiences/${slug}`}
                  className="group flex min-h-16 items-center justify-between gap-3 rounded-xl px-3 py-3 hover:bg-white/5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white sm:px-4"
                >
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                      <span className="text-sm font-medium text-white sm:text-base">{name}</span>
                      {comingSoon && <span className="text-xs text-[#D39E82]">Coming soon</span>}
                    </span>
                    <span className="mt-0.5 block text-xs leading-snug text-white/65 sm:text-sm">{detail}</span>
                  </span>
                  <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-white/65 group-hover:text-white" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SECTION E: Video Tour */}
      <section 
        id="video-tour" 
        className="w-full bg-black flex flex-col justify-center py-16 lg:py-24"
      >
        <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-20">
          
          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
            <div>
              <div className="bg-white/10 px-4 py-2 rounded-full text-[11px] font-sans font-medium text-white w-fit mb-6 border border-white/5  cursor-default">
                In Motion
              </div>
              <h2 className="font-sans text-[32px] sm:text-[38px] md:text-[42px] lg:text-[46px] leading-[1.1] tracking-tight text-white font-normal max-w-2xl">
                A Glimpse Into the Wild
              </h2>
            </div>
            <p className="text-white/80 text-sm sm:text-base leading-relaxed max-w-[320px] text-left md:text-right font-sans">
              A quiet moment from Kabini's backwaters — the kind of encounter every journey is built around.
            </p>
          </div>

          {/* Video Player Card */}
          <div 
            className="group relative block rounded-[2.2rem] overflow-hidden aspect-[16/10] sm:aspect-[16/9.5] lg:aspect-[16/8.2] w-full bg-charcoal "
          >
            <ScenicVideo
              film="in-motion"
              label="Kabini backwaters video"
              poster={backwatersPoster}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />

            {/* Bottom Left Quote Overlay */}
            <div className="absolute bottom-6 left-6 right-6 sm:bottom-10 sm:left-10 text-left text-white max-w-sm sm:max-w-md">
              <p className="text-white/95 text-xs sm:text-[15px] md:text-[17px] font-sans leading-snug font-light">
                Every visit leaves something behind — stillness, wonder, and a story worth telling.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
