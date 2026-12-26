import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Maximize2 } from 'lucide-react';
import { CAMPUS_GALLERY, LAB_DISCIPLINES } from '../config/school';
import { ParallaxImage } from './ParallaxImage';
import { APPLE_EASE, APPLE_SPRING, Reveal } from './Reveal';

interface WhyChooseSectionProps {
  onNavigateContact: () => void;
  onOpenPhoto: (index: number) => void;
}

export const WhyChooseSection: React.FC<WhyChooseSectionProps> = ({
  onNavigateContact,
  onOpenPhoto,
}) => {
  const [activeLabIndex, setActiveLabIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const activeLab = LAB_DISCIPLINES[activeLabIndex];
  const smartboardPhoto = CAMPUS_GALLERY[2];
  const openAirPhoto = CAMPUS_GALLERY[3];

  return (
    <section
      id="why-choose"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-white border-t border-[#15241C]/6"
    >
      <div className="max-w-7xl mx-auto space-y-12 sm:space-y-16">
        {/* Section Header */}
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[#609342]">
              Facilities &amp; Offerings
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-[-0.032em] text-[#1C563B] leading-[1.06] [text-wrap:balance]">
              A Better Learning Experience Starts Here.
            </h2>
          </div>
        </Reveal>

        {/* 01. MOST PROMINENT FEATURE: Authentic NSSE Forest Green Flagship Card */}
        <Reveal scale={0.985}>
          <div className="nsse-green-surface relative rounded-[28px] bg-[#1D6F45] text-white p-7 sm:p-11 lg:p-14 overflow-hidden">
            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-8 space-y-4">
                <p className="text-xs font-semibold tracking-[0.09em] uppercase text-[#C2DA5E]">
                  01 · Zero Tuition Fee · Admission Open · Limited Seats
                </p>

                <h3 className="font-display text-3xl sm:text-[2.6rem] font-bold tracking-[-0.03em] text-white leading-[1.08] [text-wrap:balance]">
                  Free Quality Education
                </h3>

                <p className="text-[15.5px] sm:text-lg text-white/88 leading-[1.62] max-w-2xl">
                  Education is provided free of cost, making quality learning accessible to every
                  student. Admission is now open for a limited time, with limited seats available.
                </p>
              </div>

              <div className="lg:col-span-4 flex lg:justify-end">
                <motion.button
                  type="button"
                  onClick={onNavigateContact}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  transition={APPLE_SPRING}
                  className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 min-h-[50px] px-8 py-3.5 rounded-full bg-[#C2DA5E] hover:bg-[#ACCE4A] text-[#1C563B] text-[15px] font-semibold tracking-[-0.01em] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Register Now</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </motion.button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 02 & 03. Clean Bright Bento: Smart Board Showcase + Pearl Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
          <Reveal delay={0.05} scale={0.985} className="lg:col-span-7 flex">
            <div className="apple-photo-frame group w-full rounded-[26px] overflow-hidden bg-white flex flex-col">
              <button
                type="button"
                onClick={() => onOpenPhoto(2)}
                aria-label="Open smart board classroom photo in full-screen viewer"
                className="block w-full flex-1 cursor-zoom-in text-left"
              >
                <ParallaxImage
                  src={smartboardPhoto.src}
                  alt={smartboardPhoto.alt}
                  aspectClassName="aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[340px]"
                  bgClassName="bg-[#F4F7F0]"
                  offset={14}
                />
              </button>
              <div className="px-5 py-4 sm:px-6 bg-white border-t border-[#15241C]/7 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[#1D6F45]">
                    {smartboardPhoto.kicker}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#15241C]">
                    {smartboardPhoto.caption}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenPhoto(2)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#15241C]/60 hover:text-[#1D6F45] transition-colors cursor-pointer shrink-0"
                >
                  <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.8} aria-hidden="true" />
                  <span className="hidden sm:inline">View</span>
                </button>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <Reveal delay={0.08} className="flex-1 flex">
              <div className="apple-bento-card w-full rounded-[24px] bg-[#F4F7F0] p-7 sm:p-8 flex flex-col justify-between">
                <span className="font-display text-sm font-semibold tabular-nums text-[#1D6F45]">
                  02
                </span>
                <div className="mt-5">
                  <h3 className="font-display text-2xl font-bold tracking-[-0.025em] text-[#15241C]">
                    Interactive Smart Boards
                  </h3>
                  <p className="mt-2.5 text-[15.5px] text-[#15241C]/68 leading-[1.62]">
                    Modern interactive smart boards make classroom learning engaging and
                    technology-driven.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.14} className="flex-1 flex">
              <div className="apple-bento-card w-full rounded-[24px] bg-[#F4F7F0] p-7 sm:p-8 flex flex-col justify-between">
                <span className="font-display text-sm font-semibold tabular-nums text-[#1D6F45]">
                  03
                </span>
                <div className="mt-5">
                  <h3 className="font-display text-2xl font-bold tracking-[-0.025em] text-[#15241C]">
                    STEM-Based Education
                  </h3>
                  <p className="mt-2.5 text-[15.5px] text-[#15241C]/68 leading-[1.62]">
                    Practical, activity-based learning focuses on Science, Technology, Engineering,
                    and Mathematics.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* 04. Interactive Science & Robotics Laboratories — Clean Apple Segmented Selector */}
        <Reveal delay={0.05} scale={0.99}>
          <div className="rounded-[28px] bg-[#F4F7F0] border border-[#15241C]/7 p-6 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-5">
                <span className="font-display text-sm font-semibold tabular-nums text-[#1D6F45]">
                  04
                </span>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-[-0.028em] text-[#15241C] leading-[1.12] [text-wrap:balance]">
                  Dedicated Science &amp; Robotics Laboratories
                </h3>
                <p className="mt-3.5 text-[15.5px] text-[#15241C]/68 leading-[1.65]">
                  Modern learning facilities for Computer Science, Biology, Chemistry, Physics, and
                  Robotics encourage practical exploration and innovation.
                </p>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <div
                  role="tablist"
                  aria-label="Laboratory Disciplines"
                  className="inline-flex flex-wrap gap-1 p-1.5 rounded-2xl bg-[#E6EEE1]"
                >
                  {LAB_DISCIPLINES.map((discipline, idx) => {
                    const isActive = idx === activeLabIndex;
                    return (
                      <button
                        key={discipline.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-controls={`lab-panel-${discipline.id}`}
                        onClick={() => setActiveLabIndex(idx)}
                        className={`relative px-3.5 sm:px-4 py-2 min-h-[40px] rounded-xl text-[13.5px] sm:text-sm font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                          isActive
                            ? 'text-[#1C563B]'
                            : 'text-[#15241C]/65 hover:text-[#15241C]'
                        }`}
                      >
                        {isActive &&
                          (prefersReducedMotion ? (
                            <span className="absolute inset-0 rounded-xl bg-white shadow-sm" />
                          ) : (
                            <motion.span
                              layoutId="lab-active-tab"
                              transition={APPLE_SPRING}
                              className="absolute inset-0 rounded-xl bg-white shadow-[0_2px_8px_rgba(17,24,19,0.08)]"
                            />
                          ))}
                        <span className="relative z-10">{discipline.name}</span>
                      </button>
                    );
                  })}
                </div>

                <div
                  id={`lab-panel-${activeLab.id}`}
                  role="tabpanel"
                  className="rounded-2xl bg-white border border-[#15241C]/7 p-6 sm:p-8 min-h-[168px] flex flex-col justify-between"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeLab.id}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.22, ease: APPLE_EASE }}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <p className="text-[11.5px] font-semibold tracking-[0.09em] uppercase text-[#1D6F45]">
                          {activeLab.focus}
                        </p>
                        <span className="font-display text-xs font-semibold tabular-nums text-[#1D6F45]">
                          {activeLab.index} / 05
                        </span>
                      </div>

                      <h4 className="mt-2.5 font-display text-2xl font-bold tracking-[-0.025em] text-[#15241C]">
                        {activeLab.name}
                      </h4>

                      <p className="mt-2 text-[15.5px] text-[#15241C]/68 leading-[1.64] max-w-xl">
                        {activeLab.summary}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 05 & 06. Reversed Bright Bento: Playground & Green Campus */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
          <div className="lg:col-span-5 flex flex-col gap-6 order-2 lg:order-1">
            <Reveal delay={0.08} className="flex-1 flex">
              <div className="apple-bento-card w-full rounded-[24px] bg-[#F4F7F0] p-7 sm:p-8 flex flex-col justify-between">
                <span className="font-display text-sm font-semibold tabular-nums text-[#1D6F45]">
                  05
                </span>
                <div className="mt-5">
                  <h3 className="font-display text-2xl font-bold tracking-[-0.025em] text-[#15241C]">
                    Playground &amp; Sports
                  </h3>
                  <p className="mt-2.5 text-[15.5px] text-[#15241C]/68 leading-[1.62]">
                    Dedicated outdoor spaces let students play, participate in physical activities,
                    and develop teamwork.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.14} className="flex-1 flex">
              <div className="apple-bento-card w-full rounded-[24px] bg-[#F4F7F0] p-7 sm:p-8 flex flex-col justify-between">
                <span className="font-display text-sm font-semibold tabular-nums text-[#1D6F45]">
                  06
                </span>
                <div className="mt-5">
                  <h3 className="font-display text-2xl font-bold tracking-[-0.025em] text-[#15241C]">
                    Green and Healthy Campus
                  </h3>
                  <p className="mt-2.5 text-[15.5px] text-[#15241C]/68 leading-[1.62]">
                    Greenery, open spaces, and a welcoming environment make everyday learning
                    enjoyable.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.05} scale={0.985} className="lg:col-span-7 flex order-1 lg:order-2">
            <div className="apple-photo-frame group w-full rounded-[26px] overflow-hidden bg-white flex flex-col">
              <button
                type="button"
                onClick={() => onOpenPhoto(3)}
                aria-label="Open green campus photo in full-screen viewer"
                className="block w-full flex-1 cursor-zoom-in text-left"
              >
                <ParallaxImage
                  src={openAirPhoto.src}
                  alt={openAirPhoto.alt}
                  aspectClassName="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[360px]"
                  bgClassName="bg-[#F4F7F0]"
                  offset={16}
                />
              </button>
              <div className="px-5 py-4 sm:px-6 bg-white border-t border-[#15241C]/7 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[#1D6F45]">
                    {openAirPhoto.kicker}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#15241C]">
                    {openAirPhoto.caption}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenPhoto(3)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#15241C]/60 hover:text-[#1D6F45] transition-colors cursor-pointer shrink-0"
                >
                  <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.8} aria-hidden="true" />
                  <span className="hidden sm:inline">View</span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
