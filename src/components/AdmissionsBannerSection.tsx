import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { APPLE_SPRING, Reveal } from './Reveal';

interface AdmissionsBannerSectionProps {
  onNavigateContact: () => void;
}

export const AdmissionsBannerSection: React.FC<AdmissionsBannerSectionProps> = ({
  onNavigateContact,
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="admissions"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#1D6F45] text-white"
    >
      <div className="max-w-4xl mx-auto text-center">
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#C2DA5E]">
            Free Quality Education · Limited Seats &amp; Limited Time
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className="mt-5 font-display text-3xl sm:text-5xl lg:text-[3.3rem] font-bold tracking-[-0.032em] leading-[1.08] text-white [text-wrap:balance]">
            Quality Education. Endless Possibilities. Zero Tuition Fee.
          </h2>
        </Reveal>

        <Reveal delay={0.14}>
          <p className="mt-5 text-lg sm:text-xl font-medium text-white/88 max-w-2xl mx-auto leading-snug [text-wrap:balance]">
            Admission is now open for a limited time. Limited seats are available.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-9 flex justify-center">
            <motion.button
              type="button"
              onClick={onNavigateContact}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              transition={APPLE_SPRING}
              className="group inline-flex items-center justify-center gap-2 min-h-[52px] px-9 py-3.5 rounded-full bg-[#C2DA5E] hover:bg-[#ACCE4A] text-[#1C563B] text-[15px] font-semibold tracking-[-0.01em] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Register Now</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5"
                strokeWidth={2}
                aria-hidden="true"
              />
            </motion.button>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
