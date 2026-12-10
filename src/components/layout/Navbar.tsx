import { useEffect, useState } from 'react';
import { CalendarCheck, Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { NAV_ITEMS, SectionId } from '../../types/navigation';
import { propertyConfig } from '../../config/propertyConfig';

interface NavbarProps {
  activeSection: SectionId;
  onScrollToSection: (section: SectionId) => void;
  onBookClick: () => void;
}

export function Navbar({ activeSection, onScrollToSection, onBookClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const overHero = !isScrolled && !mobileOpen;

  const handleLinkClick = (section: SectionId) => {
    setMobileOpen(false);
    onScrollToSection(section);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          overHero
            ? 'bg-gradient-to-b from-black/65 via-black/30 to-transparent text-[#F8F5EF]'
            : 'bg-[#F8F5EF]/95 backdrop-blur-md text-[#222222] border-b border-[#D8C5A5]/60 shadow-xs'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-20 flex items-center justify-between gap-4 lg:gap-6">
          {/* Zone 1: Pure typography brand wordmark — strictly no logos, symbols, or emblems */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className={`text-left font-serif font-medium tracking-[0.09em] sm:tracking-[0.14em] text-[11px] sm:text-base lg:text-lg whitespace-nowrap shrink-0 truncate max-w-[calc(100vw-84px)] sm:max-w-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99A62] rounded-lg ${
              overHero ? 'text-[#F8F5EF]' : 'text-[#233B2D]'
            }`}
          >
            {propertyConfig.brand.fullName}
          </a>

          {/* Zone 2: Smooth-scroll single-line section links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-6 text-sm font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99A62] rounded-lg ${
                    overHero
                      ? isActive
                        ? 'text-[#F8F5EF]'
                        : 'text-[#F8F5EF]/80 hover:text-[#F8F5EF]'
                      : isActive
                        ? 'text-[#233B2D]'
                        : 'text-[#52524E] hover:text-[#233B2D]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId={prefersReduced ? undefined : 'nav-active-underline'}
                      transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                      className={`absolute left-0 right-0 bottom-0.5 h-[1.5px] ${
                        overHero ? 'bg-[#B99A62]' : 'bg-[#233B2D]'
                      }`}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Rounded Pill Primary CTA + Mobile Squircle Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
              className={`hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A95B] ${
                overHero
                  ? 'bg-gradient-to-r from-[#C89B54] via-[#DEB978] to-[#C89B54] text-[#14231A] hover:brightness-110 shadow-[0_8px_20px_-6px_rgba(212,169,91,0.5)]'
                  : 'bg-[#233B2D] text-[#F8F5EF] hover:bg-[#192B21]'
              }`}
            >
              <CalendarCheck className={`w-4 h-4 shrink-0 ${overHero ? 'text-[#14231A]' : 'text-[#D4A95B]'}`} />
              <span>Book Your Stay</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-2xl border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99A62] ${
                overHero
                  ? 'text-[#F8F5EF] border-[#F8F5EF]/25 bg-black/25'
                  : 'text-[#233B2D] border-[#D8C5A5] bg-[#EFE9DD]/60'
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 lg:hidden bg-[#233B2D] text-[#F8F5EF] flex flex-col justify-between px-6 py-6"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#D8C5A5]/25 pb-5">
              <span className="font-serif text-xs sm:text-sm tracking-[0.12em] text-[#F8F5EF] whitespace-nowrap">
                {propertyConfig.brand.fullName}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="w-11 h-11 rounded-2xl border border-[#D8C5A5]/30 flex items-center justify-center text-[#F8F5EF] hover:text-[#B99A62]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1 my-auto py-6 overflow-y-auto">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    initial={prefersReduced ? false : { opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.22, delay: idx * 0.03 }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.id);
                    }}
                    className={`flex items-center justify-between py-3 text-left font-serif text-2xl sm:text-3xl border-b border-[#D8C5A5]/15 transition-colors ${
                      isActive ? 'text-[#B99A62]' : 'text-[#F8F5EF] hover:text-[#D8C5A5]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-xs font-sans tracking-widest text-[#D8C5A5]/60">
                      0{idx + 1}
                    </span>
                  </motion.a>
                );
              })}
            </nav>

            <div className="space-y-4 border-t border-[#D8C5A5]/25 pt-5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onBookClick();
                }}
                className="w-full py-3.5 rounded-full bg-[#B99A62] text-[#192B21] font-medium text-sm tracking-wide hover:bg-[#D8C5A5] transition-colors"
              >
                Book Your Stay
              </button>
              <p className="text-xs text-[#D8C5A5]/80 text-center">
                {propertyConfig.brand.region}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
