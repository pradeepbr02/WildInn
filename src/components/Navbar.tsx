import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search } from 'lucide-react';
import SearchModal from './SearchModal';
import { WhatsAppIcon, WHATSAPP_URL } from './WhatsAppButton';
import logoUrl from '../assets/logo.webp';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Cmd/Ctrl+K opens search anywhere; "/" opens it when not typing in a field.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if ((e.metaKey || e.ctrlKey) && k === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
        return;
      }
      const el = e.target as HTMLElement | null;
      const typing = el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);
      if (k === '/' && !typing && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const navLinks = [
    { name: 'Reels', path: '/reels' },
    { name: 'Packages', path: '/experiences' },
    { name: 'About', path: '/about' },
  ];

  return (
    <>
      <nav
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-black/70 backdrop-blur-md border-b border-white/10'
            : 'border-b border-transparent bg-gradient-to-b from-black/60 to-transparent md:bg-none'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-3 md:h-20">

            {/* Left: Logo and Brand */}
            <div className="shrink-0">
              <Link id="logo-link" to="/" className="group flex items-center gap-2.5 md:gap-3">
                <img
                  src={logoUrl}
                  alt=""
                  className="w-9 h-9 shrink-0 rounded-full object-cover border border-white/10 transition-transform duration-300 group-hover:scale-110"
                />
                <span className="flex items-baseline gap-1.5">
                  <span className="whitespace-nowrap font-sans text-[17px] font-semibold tracking-wide text-white">
                    Wild Inn
                  </span>
                  <span className="hidden font-mono text-[9px] font-medium uppercase tracking-[0.2em] text-white/45 md:inline">
                    Expedition
                  </span>
                </span>
              </Link>
            </div>

            {/* Right: Search + nav links (Desktop) / Search icon (Mobile) */}
            <div className="flex shrink-0 items-center gap-2 md:gap-3">
              {/* Desktop search pill */}
              <button
                type="button"
                id="nav-search-desktop"
                onClick={() => setSearchOpen(true)}
                className="hidden md:flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs text-white/55 transition-colors hover:bg-white/10 hover:text-white/80"
              >
                <Search className="h-3.5 w-3.5" />
                <span>Search</span>
                <kbd className="ml-1 rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-sans text-white/50">⌘K</kbd>
              </button>

              {/* Mobile search button */}
              <button
                type="button"
                id="nav-search-mobile"
                onClick={() => setSearchOpen(true)}
                aria-label="Search"
                className="flex h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 text-xs text-white backdrop-blur-sm transition-colors hover:bg-white/15 min-[380px]:px-3.5 md:hidden"
              >
                <Search className="h-3.5 w-3.5" />
                <span className="hidden min-[380px]:inline">Search</span>
              </button>

              {/* Mobile WhatsApp icon */}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="md:hidden flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white transition-transform active:scale-95"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>

              <div className="hidden md:flex items-center space-x-7">
                {navLinks.map((link) => (
                  <Link
                    id={`nav-link-${link.name.toLowerCase()}`}
                    key={link.path}
                    to={link.path}
                    className={`text-sm font-medium tracking-wide transition-colors duration-200 ${
                      location.pathname === link.path
                        ? 'font-semibold text-white border-b border-white pb-1'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </nav>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
