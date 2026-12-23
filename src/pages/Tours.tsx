import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import { DESTINATIONS, COMING_SOON } from '../data/destinationsData';
import SEO from '../components/SEO';
import { usePackagePrices } from '../hooks/usePackagePrices';

export default function Tours() {
  const { withLivePrice } = usePackagePrices();

  const startingPrice = (dest: (typeof DESTINATIONS)[number]) => {
    const rupees = dest.packages.map((p) => {
      const live = withLivePrice(dest.id, p);
      return Number(String(live.price).replace(/[^\d]/g, '')) || 0;
    });
    const min = rupees.length ? Math.min(...rupees.filter((n) => n > 0)) : 0;
    return min.toLocaleString('en-IN');
  };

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
      }
    ]
  };

  return (
    <div id="experiences-discovery-page" className="bg-black text-white min-h-screen font-sans selection:bg-[#D39E82] selection:text-black">
      <SEO 
        title="Wildlife Experiences" 
        description="Explore safari packages and book wildlife experiences across India and Kenya."
        structuredData={breadcrumbSchema}
      />
      
      {/* 2. Destination Grid */}
      <section id="destinations-grid" className="w-full bg-black pt-32 pb-24 sm:pt-40 sm:pb-32 scroll-mt-16">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-20 space-y-24">
          
          {DESTINATIONS.map((dest, idx) => (
            <motion.div 
              key={dest.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center"
            >
              {/* Image side */}
              <div className={`lg:col-span-7 ${idx % 2 !== 0 ? 'lg:order-2' : ''}`}>
                <Link to={`/experiences/${dest.id}`} className="block relative rounded-[2rem] overflow-hidden aspect-[4/3] lg:aspect-[16/10]">
                  <img 
                    src={dest.heroImage} 
                    alt={dest.name}
                    loading="lazy"
                    className={`absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 ${(dest as any).imagePosition || 'object-center'}`}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
                </Link>
              </div>

              {/* Content side */}
              <div className={`lg:col-span-5 space-y-8 ${idx % 2 !== 0 ? 'lg:order-1' : ''}`}>
                <div>
                  <h2 className="text-4xl sm:text-5xl font-sans text-white mb-4">{dest.name}</h2>
                  <p className="text-white/70 text-lg leading-relaxed font-light">
                    {dest.description}
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-white/50">Wildlife Highlights</h4>
                  <div className="flex flex-wrap gap-2">
                    {['Tiger', 'Elephant', 'Leopard', 'Birdlife'].map((animal, i) => (
                      <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-sm text-white/80">
                        {animal}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6 py-6 border-y border-white/10">
                  <div>
                    <span className="block text-xs font-mono uppercase tracking-widest text-white/50 mb-1">Starting From</span>
                    <span className="text-2xl font-sans text-white">₹{startingPrice(dest)}</span>
                  </div>
                  <div>
                    <span className="block text-xs font-mono uppercase tracking-widest text-white/50 mb-1">Available</span>
                    <span className="text-xl font-sans text-white">{dest.packages.length} {dest.packages.length === 1 ? 'Experience' : 'Experiences'}</span>
                  </div>
                </div>

                <Link
                  to={`/experiences/${dest.id}`}
                  className="group/pill inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-white transition-colors hover:border-white/30 hover:bg-white/10 hover:text-[#D39E82] font-sans uppercase tracking-wider text-sm font-medium"
                >
                  <span>Book Now</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/pill:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          ))}

        </div>
      </section>
      <section aria-labelledby="coming-soon-heading" className="border-t border-white/10 bg-[#0a0a0a] py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16 xl:px-20">
          <h2 id="coming-soon-heading" className="mb-8 text-4xl font-sans text-white">Coming Soon</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {COMING_SOON.map((destination) => (
              <article key={destination.id} className="overflow-hidden rounded-[2rem] border border-white/10 bg-[#121212]">
                <img
                  src={destination.heroImage}
                  alt={destination.name}
                  loading="lazy"
                  className={`aspect-[16/9] w-full object-cover ${destination.imagePosition}`}
                />
                <div className="space-y-2 p-6 sm:p-8">
                  <h3 className="text-xl text-white">{destination.name}</h3>
                  <p className="text-sm text-white/60">{destination.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

