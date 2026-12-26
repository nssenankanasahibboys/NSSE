import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ResilientImage } from './ResilientImage';

interface ParallaxImageProps {
  src: string;
  alt: string;
  aspectClassName?: string;
  bgClassName?: string;
  loading?: 'eager' | 'lazy';
  /** Maximum vertical parallax offset in px (positive = subtle depth shift). */
  offset?: number;
  className?: string;
}

/**
 * Scroll-linked parallax photo container using compositor-only transforms.
 * Stays bounded inside overflow-hidden mask with subtle hover zoom on desktop.
 */
export const ParallaxImage: React.FC<ParallaxImageProps> = ({
  src,
  alt,
  aspectClassName = 'aspect-[4/3]',
  bgClassName = 'bg-[#EDF4EC]',
  loading = 'lazy',
  offset = 18,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.065, 1.045, 1.065]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden ${aspectClassName} ${bgClassName} ${className}`}
    >
      {prefersReducedMotion ? (
        <ResilientImage
          src={src}
          alt={alt}
          loading={loading}
          className="w-full h-full object-cover object-center"
        />
      ) : (
        <motion.div
          style={{ y, scale }}
          className="w-full h-full will-change-transform"
        >
          <ResilientImage
            src={src}
            alt={alt}
            loading={loading}
            className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          />
        </motion.div>
      )}
    </div>
  );
};
