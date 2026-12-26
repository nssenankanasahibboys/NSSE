import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, ArrowUpRight, Maximize2 } from 'lucide-react';
import { CAMPUS_GALLERY, SCHOOL_LINKS } from '../config/school';
import { ResilientImage } from './ResilientImage';
import { FacebookIcon, InstagramIcon } from './SocialIcons';
import { APPLE_EASE, APPLE_SPRING } from './Reveal';

interface HeroSectionProps {
  onNavigateContact: () => void;
  onOpenPhoto: (index: number) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigateContact,
  onOpenPhoto,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const heroPhoto = CAMPUS_GALLERY[0];

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  });

  const stageScale = useTransform(scrollYProgress, [0, 0.45, 1], [0.96, 1, 1.015]);
  const imageY = useTransform(scrollYProgress, [0, 1], [-14, 14]);

  const fadeUp = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: APPLE_EASE },
        };

  return (
    <section
      id="home"
      className="relative overflow-x-clip bg-white pt-28 sm:pt-36 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="relative max-w-7xl mx-auto">
        {/* Clean Centered Apple.com Editorial Opening */}
        <div className="max-w-3xl mx-auto text-center">
          <motion.p
            {...fadeUp(0)}
            className="text-[13px] sm:text-sm font-semibold tracking-[0.02em] text-[#1D6F45]"
          >
            Limited Seats · Limited Time · Zero Tuition Fee · No Hidden Charges
          </motion.p>

          <motion.h1
            {...fadeUp(0.06)}
            className="mt-4 font-display font-bold tracking-[-0.04em] text-[#111813] text-[clamp(2.8rem,7vw,5.25rem)] leading-[1.01] [text-wrap:balance]"
          >
            Admission Open
          </motion.h1>

          <motion.p
            {...fadeUp(0.12)}
            className="mt-5 font-display text-xl sm:text-[1.6rem] font-medium tracking-[-0.02em] text-[#111813]/85 leading-snug [text-wrap:balance]"
          >
            Give Your Child the Opportunity to Shine.
          </motion.p>

          <motion.p
            {...fadeUp(0.17)}
            className="mt-3 text-[15.5px] sm:text-[17px] text-[#111813]/65 leading-[1.6] max-w-2xl mx-auto"
          >
            Free quality education at Nawaz Sharif School of Eminence, Nankana Sahib — building a
            brighter future through equal opportunities and a learning environment where every child
            matters.
          </motion.p>

          {/* Crisp Primary & Secondary Pill CTAs (classic Apple.com proportion) */}
          <motion.div
            {...fadeUp(0.22)}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5"
          >
            <motion.a
              href={SCHOOL_LINKS.admissionForm}
              target="_blank"
              rel="noopener noreferrer"
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              transition={APPLE_SPRING}
              className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 min-h-[50px] px-8 py-3 rounded-full bg-[#1D6F45] hover:bg-[#1C563B] text-white text-[15px] font-semibold tracking-[-0.01em] transition-colors duration-200 whitespace-nowrap"
            >
              <span>Register Now</span>
              <ArrowUpRight
                className="w-4 h-4 shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={2}
                aria-hidden="true"
              />
            </motion.a>

            <motion.button
              type="button"
              onClick={onNavigateContact}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              transition={APPLE_SPRING}
              className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 min-h-[50px] px-7 py-3 rounded-full bg-[#F5F7F5] hover:bg-[#EBF0EB] text-[#111813] border border-[#111813]/10 text-[15px] font-medium tracking-[-0.01em] transition-colors duration-200 cursor-pointer whitespace-nowrap"
            >
              <span>Contact Us</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </motion.button>
          </motion.div>

          {/* Subtle Social Links */}
          <motion.div
            {...fadeUp(0.27)}
            className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13.5px] font-medium text-[#111813]/62"
          >
            <a
              href={SCHOOL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#1D6F45] transition-colors"
            >
              <InstagramIcon className="w-3.5 h-3.5 shrink-0" />
              <span>Instagram</span>
            </a>

            <span aria-hidden="true" className="text-[#111813]/20">
              ·
            </span>

            <a
              href={SCHOOL_LINKS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#1D6F45] transition-colors"
            >
              <FacebookIcon className="w-3.5 h-3.5 shrink-0" />
              <span>Facebook</span>
            </a>

            <span aria-hidden="true" className="text-[#111813]/20">
              ·
            </span>

            <a
              href="#about"
              className="hover:text-[#1D6F45] transition-colors"
            >
              Explore Our School
            </a>
          </motion.div>
        </div>

        {/* Crisp Full-Width Unobstructed Campus Stage */}
        <div ref={stageRef} className="mt-12 sm:mt-16 max-w-6xl mx-auto">
          <motion.div
            style={prefersReducedMotion ? undefined : { scale: stageScale }}
            className="apple-photo-frame group rounded-[24px] sm:rounded-[30px] overflow-hidden bg-white will-change-transform"
          >
            <button
              type="button"
              onClick={() => onOpenPhoto(0)}
              aria-label="Open campus building photo in full-screen viewer"
              className="relative block w-full aspect-[16/10] overflow-hidden bg-[#F5F7F5] cursor-zoom-in text-left"
            >
              <motion.div
                style={prefersReducedMotion ? undefined : { y: imageY }}
                className="w-full h-full will-change-transform"
              >
                <ResilientImage
                  src={heroPhoto.src}
                  alt={heroPhoto.alt}
                  loading="eager"
                  className="w-full h-full object-cover object-center scale-[1.05] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.075]"
                />
              </motion.div>
            </button>

            <div className="px-5 py-4 sm:px-7 bg-white border-t border-[#111813]/7 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[#1D6F45]">
                  Free Education · Limited Seats &amp; Time
                </p>
                <p className="mt-0.5 text-sm sm:text-[15px] font-medium text-[#111813]">
                  {heroPhoto.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenPhoto(0)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#111813]/60 hover:text-[#1D6F45] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.8} aria-hidden="true" />
                <span>View Photo</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
