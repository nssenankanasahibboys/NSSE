import React from 'react';
import { ArrowDownRight, Maximize2 } from 'lucide-react';
import { CAMPUS_GALLERY } from '../config/school';
import { ParallaxImage } from './ParallaxImage';
import { Reveal } from './Reveal';

interface AboutSectionProps {
  onOpenPhoto: (index: number) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenPhoto }) => {
  const classroomPhoto = CAMPUS_GALLERY[1];

  return (
    <section
      id="about"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#F5F7F5] border-t border-[#111813]/6"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Column: Real Classroom Photography */}
          <Reveal delay={0.04} scale={0.985} className="lg:col-span-6">
            <div className="apple-photo-frame group rounded-[26px] overflow-hidden bg-white">
              <button
                type="button"
                onClick={() => onOpenPhoto(1)}
                aria-label="Open classroom photo in full-screen viewer"
                className="block w-full cursor-zoom-in text-left"
              >
                <ParallaxImage
                  src={classroomPhoto.src}
                  alt={classroomPhoto.alt}
                  aspectClassName="aspect-[4/3]"
                  bgClassName="bg-[#F5F7F5]"
                  offset={16}
                />
              </button>
              <div className="px-5 py-3.5 sm:px-6 bg-white border-t border-[#111813]/7 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[#1D6F45]">
                    {classroomPhoto.kicker}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#111813]">
                    {classroomPhoto.caption}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenPhoto(1)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#111813]/60 hover:text-[#1D6F45] transition-colors cursor-pointer shrink-0"
                >
                  <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.8} aria-hidden="true" />
                  <span className="hidden sm:inline">View</span>
                </button>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Official School Introduction */}
          <div className="lg:col-span-6">
            <Reveal delay={0.08}>
              <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[#1D6F45]">
                About Us
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.03em] text-[#111813] leading-[1.09] [text-wrap:balance]">
                Welcome to Nawaz Sharif School of Eminence
              </h2>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="mt-5 text-[16px] sm:text-[17.5px] text-[#111813]/68 leading-[1.68] max-w-[54ch]">
                At Nawaz Sharif School of Eminence, Nankana Sahib, we believe that education is the
                foundation of a brighter future. Our vision is to provide students with an
                environment that encourages learning, curiosity, personal development, and academic
                excellence.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-8 pt-6 border-t border-[#111813]/10 flex flex-wrap items-center justify-between gap-4">
                <div className="text-sm text-[#111813]/65">
                  <span className="font-semibold text-[#1D6F45]">Free Quality Education</span>
                  <span aria-hidden="true" className="mx-2">
                    ·
                  </span>
                  <span>Nankana Sahib, Pakistan</span>
                </div>

                <a
                  href="#why-choose"
                  className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D6F45] hover:text-[#1C563B] transition-colors whitespace-nowrap"
                >
                  <span>Explore Facilities</span>
                  <ArrowDownRight
                    className="w-4 h-4 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
