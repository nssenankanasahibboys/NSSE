import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { NsseLogo } from './NsseLogo';
import { APPLE_EASE, APPLE_SPRING } from './Reveal';

interface NavbarProps {
  onNavigateContact: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About Us', href: '#about', id: 'about' },
  { label: 'Why Choose NSSE', href: '#why-choose', id: 'why-choose' },
  { label: 'Admission', href: '#admissions', id: 'admissions' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onNavigateContact }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-24% 0px -54% 0px',
        threshold: [0.08, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, id: string) => {
    setMobileMenuOpen(false);
    setActiveId(id);
    if (href === '#contact') {
      e.preventDefault();
      onNavigateContact();
    }
  };

  const handleContactButton = () => {
    setMobileMenuOpen(false);
    onNavigateContact();
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div className="max-w-7xl mx-auto pointer-events-auto">
        <div
          className={`flex items-center justify-between gap-4 lg:gap-8 rounded-2xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled
              ? 'apple-glass-nav-scrolled px-4 sm:px-6 py-2.5'
              : 'apple-glass-nav px-4 sm:px-6 py-3'
          }`}
        >
          {/* Zone 1: Official Crest + Full School Name on Mobile & Desktop */}
          <a
            href="#home"
            onClick={() => {
              setMobileMenuOpen(false);
              setActiveId('home');
            }}
            className="flex items-center gap-2.5 sm:gap-3 min-w-0 whitespace-nowrap sm:shrink-0 rounded-lg group"
            aria-label="Nawaz Sharif School of Eminence Home"
          >
            <NsseLogo className="w-8 h-8 sm:w-9 sm:h-9 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]" />
            <span className="font-display font-semibold tracking-[-0.02em] text-[#111813] text-[13px] min-[400px]:text-sm sm:text-[15.5px] truncate transition-colors duration-200 group-hover:text-[#1D6F45]">
              Nawaz Sharif School of Eminence
            </span>
          </a>

          {/* Zone 2: Clean Typography Nav Links */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href, item.id)}
                  className={`relative py-1.5 text-[14px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#1D6F45]'
                      : 'text-[#111813]/70 hover:text-[#111813]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive &&
                    (prefersReducedMotion ? (
                      <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] rounded-full bg-[#1D6F45]" />
                    ) : (
                      <motion.span
                        layoutId="navbar-active-indicator"
                        transition={APPLE_SPRING}
                        className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] rounded-full bg-[#1D6F45]"
                      />
                    ))}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Clean CTA + Mobile Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <motion.button
              type="button"
              whileTap={prefersReducedMotion ? undefined : { scale: 0.965 }}
              transition={APPLE_SPRING}
              onClick={handleContactButton}
              className="hidden sm:inline-flex items-center justify-center min-h-[38px] px-5 py-2 rounded-full bg-[#1D6F45] hover:bg-[#1C563B] text-white text-[13.5px] font-semibold tracking-[-0.01em] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Contact Us</span>
            </motion.button>

            <motion.button
              type="button"
              whileTap={prefersReducedMotion ? undefined : { scale: 0.93 }}
              transition={APPLE_SPRING}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-xl text-[#111813] hover:bg-[#111813]/5 transition-colors cursor-pointer"
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileMenuOpen ? (
                  <motion.span
                    key="close"
                    initial={prefersReducedMotion ? false : { opacity: 0, rotate: -45, scale: 0.85 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, rotate: 45, scale: 0.85 }}
                    transition={{ duration: 0.16, ease: APPLE_EASE }}
                  >
                    <X className="w-5 h-5" strokeWidth={1.75} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={prefersReducedMotion ? false : { opacity: 0, rotate: 45, scale: 0.85 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, rotate: -45, scale: 0.85 }}
                    transition={{ duration: 0.16, ease: APPLE_EASE }}
                  >
                    <Menu className="w-5 h-5" strokeWidth={1.75} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>

        {/* Crisp Light Frosted Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              id="mobile-nav-drawer"
              aria-label="Mobile Navigation"
              initial={prefersReducedMotion ? false : { opacity: 0, y: -8, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6, scale: 0.985 }}
              transition={{ duration: 0.22, ease: APPLE_EASE }}
              className="lg:hidden apple-glass-nav-scrolled rounded-2xl p-3 mt-2 flex flex-col gap-1 origin-top"
            >
              {NAV_LINKS.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18, delay: idx * 0.025, ease: APPLE_EASE }}
                    onClick={(e) => handleLinkClick(e, item.href, item.id)}
                    className={`flex items-center min-h-[44px] px-4 rounded-xl text-[15px] font-medium transition-colors ${
                      isActive
                        ? 'bg-[#1D6F45]/8 text-[#1D6F45]'
                        : 'text-[#111813] hover:bg-[#111813]/4 hover:text-[#1D6F45]'
                    }`}
                  >
                    {item.label}
                  </motion.a>
                );
              })}
              <div className="pt-2 mt-1 border-t border-[#111813]/8 sm:hidden">
                <button
                  type="button"
                  onClick={handleContactButton}
                  className="w-full min-h-[44px] px-5 py-2.5 rounded-full bg-[#1D6F45] hover:bg-[#1C563B] text-white text-[15px] font-semibold transition-colors cursor-pointer active:scale-[0.98]"
                >
                  Contact Us
                </button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
