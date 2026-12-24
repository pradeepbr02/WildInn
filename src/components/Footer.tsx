import { Link } from 'react-router-dom';
import { Instagram } from 'lucide-react';
import ResponsivePhoto, { footerPhoto } from './ResponsivePhoto';
import { EXPEDITION_NAME, INSTAGRAM_URL } from '../lib/brand';

export default function Footer() {
  const scrolltoTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Experiences', path: '/experiences' },
    { name: 'About', path: '/about' },
  ];

  return (
    <footer id="global-footer" className="bg-black w-full pt-6">
      {/* Centered Inset Card Footer */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="relative overflow-hidden text-[#FAF7F2] rounded-[2.5rem] px-6 py-10 sm:p-10 lg:p-16 border border-white/10 shadow-xl"
        >
          <ResponsivePhoto src={footerPhoto} alt="" loading="lazy" fetchPriority="low" className="absolute inset-0 size-full object-cover object-[center_30%]" />
          <div className="absolute inset-0 bg-black/65 z-0 pointer-events-none" />
          
          {/* Main Footer Content */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 items-start">
            
            {/* Left Brand Column */}
            <div className="md:col-span-5 space-y-6">
              <Link id="footer-logo" to="/" className="flex items-center gap-4 group" onClick={scrolltoTop}>
                <img
                  src="/logo.webp"
                  loading="lazy"
                  alt=""
                  className="w-12 h-12 rounded-full object-cover border border-white/10 transition-transform duration-300 group-hover:scale-110"
                />
                <span className="font-sans text-[32px] sm:text-[40px] font-normal tracking-tight text-white leading-none">
                  Wildinn
                  <span className="mt-1 block font-mono text-[11px] uppercase tracking-[0.2em] text-white/80">Expeditions</span>
                </span>
              </Link>
              <div className="h-[1px] w-12 bg-white/20" />
              <p className="text-white/70 text-xs sm:text-sm font-sans max-w-sm leading-relaxed">
                Discover the beauty of the wild through journeys that stay in your stories. Guided safaris, sunset viewing, stargazing, and private treks led by certified guides.
              </p>
            </div>

            {/* Right Links Columns */}
            <div className="md:col-span-7 grid grid-cols-1 min-[460px]:grid-cols-2 gap-8 md:justify-items-end">
              
              {/* Navigation Links Column */}
              <div className="space-y-4">
                <span className="text-white/40 text-xs sm:text-[13px] font-sans uppercase tracking-wider block font-medium">
                  Navigation
                </span>
                <ul className="space-y-2">
                  {navLinks.map((link) => (
                    <li key={link.path}>
                      <Link
                        id={`footer-nav-link-${link.name.toLowerCase()}`}
                        to={link.path}
                        onClick={scrolltoTop}
                        className="text-white text-base sm:text-lg hover:text-white/85 transition-colors font-sans block font-normal"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact & Social Column */}
              <div className="space-y-4 text-left">
                <span className="text-white/40 text-xs sm:text-[13px] font-sans uppercase tracking-wider block font-medium">
                  Contact
                </span>
                <ul className="space-y-3">
                  <li>
                    <span className="block text-[11px] text-white/40 font-sans uppercase">Phone</span>
                    <a
                      href="tel:+918525911685"
                      className="text-white text-[14px] sm:text-[15px] hover:text-white/85 transition-colors font-sans font-normal flex items-center min-h-11"
                    >
                      +91 8525911685
                    </a>
                    <a
                      href="tel:+918660774511"
                      className="text-white/80 text-[14px] sm:text-[15px] hover:text-white/85 transition-colors font-sans font-normal flex items-center min-h-11"
                    >
                      +91 8660774511
                    </a>
                  </li>
                  <li>
                    <span className="block text-[11px] text-white/40 font-sans uppercase">Email</span>
                    <a
                      href="mailto:support@wildinn.com"
                      className="text-white text-[14px] sm:text-[15px] hover:text-white/85 transition-colors font-sans font-normal break-all"
                    >
                      support@wildinn.com
                    </a>
                  </li>
                  <li className="pt-2">
                    <a
                      id="footer-social-instagram"
                      href={INSTAGRAM_URL}
                      aria-label={`${EXPEDITION_NAME} on Instagram`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors font-sans font-medium text-sm bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full hover:bg-white/10"
                    >
                      <Instagram className="w-4 h-4 text-white" />
                      <span>Instagram</span>
                    </a>
                  </li>
                </ul>
              </div>

            </div>

          </div>

        </div>

        <nav aria-label="Safari destinations" className="mt-6 flex flex-wrap justify-center gap-x-6 px-4 text-sm text-white/80">
          <Link className="py-3 hover:underline" to="/experiences/kabini">Kabini safari packages</Link>
          <Link className="py-3 hover:underline" to="/experiences/brt">BRT Tiger Reserve guide</Link>
          <Link className="py-3 hover:underline" to="/experiences/masinagudi">Masinagudi &amp; Mudumalai</Link>
        </nav>
        <div className="py-10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-sans text-white/60">
          <div>
            © 2026 Wild Inn. All rights reserved.
          </div>
        </div>

      </div>
    </footer>
  );
}
