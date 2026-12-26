import React, { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { CampusPhoto } from '../config/school';
import { APPLE_EASE, APPLE_SPRING } from './Reveal';

interface PhotoLightboxProps {
  photos: CampusPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export const PhotoLightbox: React.FC<PhotoLightboxProps> = ({
  photos,
  activeIndex,
  onClose,
  onSelectIndex,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < photos.length;
  const current = isOpen ? photos[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onSelectIndex((activeIndex + 1) % photos.length);
      } else if (e.key === 'ArrowLeft') {
        onSelectIndex((activeIndex - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, photos.length, onClose, onSelectIndex]);

  const handlePrev = () => {
    if (activeIndex === null) return;
    onSelectIndex((activeIndex - 1 + photos.length) % photos.length);
  };

  const handleNext = () => {
    if (activeIndex === null) return;
    onSelectIndex((activeIndex + 1) % photos.length);
  };

  return (
    <AnimatePresence>
      {isOpen && current && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${current.caption} full-screen view`}
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.22, ease: APPLE_EASE }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 backdrop-blur-xl p-4 sm:p-8"
        >
          <motion.button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
            transition={APPLE_SPRING}
            aria-label="Close photo viewer"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/15 border border-white/25 backdrop-blur-md text-white hover:bg-white/25 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.8} />
          </motion.button>

          <motion.button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
            transition={APPLE_SPRING}
            aria-label="Previous photo"
            className="hidden sm:inline-flex absolute left-5 lg:left-8 z-20 items-center justify-center w-12 h-12 rounded-full bg-white/15 border border-white/25 backdrop-blur-md text-white hover:bg-white/25 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" strokeWidth={1.75} />
          </motion.button>

          <motion.button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
            transition={APPLE_SPRING}
            aria-label="Next photo"
            className="hidden sm:inline-flex absolute right-5 lg:right-8 z-20 items-center justify-center w-12 h-12 rounded-full bg-white/15 border border-white/25 backdrop-blur-md text-white hover:bg-white/25 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" strokeWidth={1.75} />
          </motion.button>

          <motion.div
            key={current.id}
            onClick={(e) => e.stopPropagation()}
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97, y: 6 }}
            transition={{ duration: 0.28, ease: APPLE_EASE }}
            className="relative flex flex-col items-center gap-3.5 max-w-[min(92vw,1080px)]"
          >
            <div className="rounded-[22px] overflow-hidden shadow-2xl border border-white/15">
              <img
                src={current.src}
                alt={current.alt}
                className="block w-auto h-auto max-w-[min(92vw,1080px)] max-h-[74vh]"
              />
            </div>

            <div className="w-full max-w-xl px-5 py-3.5 rounded-2xl bg-white shadow-xl border border-[#15241C]/8 flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold tracking-[0.09em] uppercase text-[#1D6F45]">
                  {current.kicker}
                </p>
                <p className="mt-0.5 text-sm sm:text-[15px] font-medium text-[#15241C]">
                  {current.caption}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous photo"
                  className="sm:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#F4F7F0] text-[#15241C] active:scale-95 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-medium tabular-nums text-[#15241C]/60 px-1">
                  0{activeIndex + 1} / 0{photos.length}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next photo"
                  className="sm:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#F4F7F0] text-[#15241C] active:scale-95 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
