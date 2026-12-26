import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { SCHOOL_LINKS } from '../config/school';
import { NsseLogo } from './NsseLogo';
import { FacebookIcon, InstagramIcon } from './SocialIcons';
import { APPLE_SPRING } from './Reveal';

interface FooterProps {
  onNavigateContact: () => void;
}

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Why Choose NSSE', href: '#why-choose' },
  { label: 'Admission', href: '#admissions' },
  { label: 'Contact', href: '#contact' },
];

export const Footer: React.FC<FooterProps> = ({ onNavigateContact }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <footer className="bg-[#1C563B] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Left: Official Logo + Name + Mission + Social Links */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-3.5">
              <NsseLogo className="w-12 h-12 shrink-0" />
              <div>
                <p className="font-display text-lg font-bold tracking-[-0.02em] text-white">
                  Nawaz Sharif School of Eminence
                </p>
                <p className="text-sm text-[#C2DA5E] font-medium">Nankana Sahib</p>
              </div>
            </div>
            <p className="text-sm sm:text-[15px] text-white/78 leading-relaxed max-w-sm">
              Empowering young minds through education and opportunities.
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={SCHOOL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow NSSE Nankana Sahib on Instagram"
                className="inline-flex items-center gap-2 min-h-[40px] px-4 rounded-full bg-white/10 border border-white/18 hover:bg-white hover:text-[#1C563B] text-white text-xs font-semibold transition-colors duration-200"
              >
                <InstagramIcon className="w-3.5 h-3.5 shrink-0" />
                <span>Instagram</span>
              </a>
              <a
                href={SCHOOL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow NSSE Nankana Sahib on Facebook"
                className="inline-flex items-center gap-2 min-h-[40px] px-4 rounded-full bg-white/10 border border-white/18 hover:bg-white hover:text-[#1C563B] text-white text-xs font-semibold transition-colors duration-200"
              >
                <FacebookIcon className="w-3.5 h-3.5 shrink-0" />
                <span>Facebook</span>
              </a>
            </div>
          </div>

          {/* Middle: Navigation Links */}
          <div className="md:col-span-3">
            <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#C2DA5E]">
              Navigation
            </p>
            <ul className="mt-4 space-y-2">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      if (link.href === '#contact') {
                        e.preventDefault();
                        onNavigateContact();
                      }
                    }}
                    className="inline-block py-1 text-sm text-white/80 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Address, Official Contact Info & Contact Us Button */}
          <div className="md:col-span-4 space-y-4">
            <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#C2DA5E]">
              Campus Contact
            </p>
            <div className="space-y-2 text-sm text-white/80">
              <p className="text-white font-medium">{SCHOOL_LINKS.address}</p>
              <p>
                Location:{' '}
                <a
                  href={SCHOOL_LINKS.campusMap}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#C2DA5E] font-medium hover:underline underline-offset-2"
                >
                  {SCHOOL_LINKS.plusCode}
                </a>
              </p>
              <p>
                Phone:{' '}
                <a
                  href={SCHOOL_LINKS.phoneHref}
                  className="hover:text-[#C2DA5E] tabular-nums transition-colors"
                >
                  {SCHOOL_LINKS.phoneDisplay}
                </a>
              </p>
              <p>
                Email:{' '}
                <a
                  href={SCHOOL_LINKS.emailHref}
                  className="hover:text-[#C2DA5E] break-all transition-colors"
                >
                  {SCHOOL_LINKS.emailDisplay}
                </a>
              </p>
            </div>

            <div className="pt-2">
              <motion.button
                type="button"
                onClick={onNavigateContact}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                transition={APPLE_SPRING}
                className="group inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-[#C2DA5E] hover:bg-[#ACCE4A] text-[#1C563B] text-sm font-semibold tracking-[-0.01em] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Contact Us</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </motion.button>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/68">
          <p>© 2026 Nawaz Sharif School of Eminence. All Rights Reserved.</p>
          <p>Nankana Sahib, Pakistan</p>
        </div>
      </div>
    </footer>
  );
};
