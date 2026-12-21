"use client";

import { useEffect, useState, type ReactNode } from 'react';
import { motion, type Variants } from 'framer-motion';
import { cn } from '@/lib/utils';

type AnimationType =
  | "fade-in"
  | "slide-up"
  | "slide-left"
  | "slide-right"
  | "zoom-3d"
  | "flip-up";

interface AnimatedWrapperProps {
  children: ReactNode;
  className?: string;
  animationType?: AnimationType;
  delay?: string | number;
  once?: boolean;
  threshold?: number;
}

/**
 * Parses legacy delay strings like "delay-100ms", "delay-200", or numeric seconds.
 */
function parseDelaySeconds(delay?: string | number): number {
  if (typeof delay === 'number') return delay;
  if (!delay) return 0;
  const match = delay.match(/(\d+(?:\.\d+)?)/);
  if (!match) return 0;
  const value = parseFloat(match[1]);
  return value >= 10 ? value / 1000 : value;
}

// Mobile-safe vertical/fade variants (default during SSR & touch devices so nothing ever shifts outside the DOM)
const mobileVariantsMap: Record<AnimationType, Variants> = {
  "fade-in": {
    hidden: { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0 },
  },
  "slide-up": {
    hidden: { opacity: 0, y: 20, scale: 0.99 },
    visible: { opacity: 1, y: 0, scale: 1 },
  },
  "slide-left": {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  },
  "slide-right": {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  },
  "zoom-3d": {
    hidden: { opacity: 0, y: 18, scale: 0.96 },
    visible: { opacity: 1, y: 0, scale: 1 },
  },
  "flip-up": {
    hidden: { opacity: 0, y: 20, scale: 0.98 },
    visible: { opacity: 1, y: 0, scale: 1 },
  },
};

// Richer 3D motion variants applied only after confirming desktop viewport
const desktopVariantsMap: Record<AnimationType, Variants> = {
  "fade-in": {
    hidden: { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0 },
  },
  "slide-up": {
    hidden: { opacity: 0, y: 28, scale: 0.98 },
    visible: { opacity: 1, y: 0, scale: 1 },
  },
  "slide-left": {
    hidden: { opacity: 0, x: 28, rotateY: -4 },
    visible: { opacity: 1, x: 0, rotateY: 0 },
  },
  "slide-right": {
    hidden: { opacity: 0, x: -28, rotateY: 4 },
    visible: { opacity: 1, x: 0, rotateY: 0 },
  },
  "zoom-3d": {
    hidden: { opacity: 0, scale: 0.92, rotateX: 8, y: 20 },
    visible: { opacity: 1, scale: 1, rotateX: 0, y: 0 },
  },
  "flip-up": {
    hidden: { opacity: 0, rotateX: 12, y: 24, transformOrigin: 'bottom center' },
    visible: { opacity: 1, rotateX: 0, y: 0, transformOrigin: 'bottom center' },
  },
};

export function AnimatedWrapper({
  children,
  className,
  animationType = "fade-in",
  delay,
  once = true,
  threshold = 0.08,
}: AnimatedWrapperProps) {
  // Default to false (mobile-safe) on SSR and first paint so cards never overflow horizontally
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktop(mql.matches);
    update();
    mql.addEventListener('change', update);
    return () => mql.removeEventListener('change', update);
  }, []);

  const chosenVariants = isDesktop
    ? desktopVariantsMap[animationType]
    : mobileVariantsMap[animationType];

  const baseDelay = parseDelaySeconds(delay);
  // Keep stagger snappy on mobile so scrolling feels crisp
  const effectiveDelay = isDesktop ? baseDelay : Math.min(baseDelay * 0.6, 0.18);

  return (
    <div
      style={isDesktop ? { perspective: 1000 } : undefined}
      className={cn('min-w-0', className)}
    >
      <motion.div
        variants={chosenVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once, amount: threshold }}
        transition={{
          duration: isDesktop ? 0.6 : 0.45,
          delay: effectiveDelay,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="h-full will-change-[transform,opacity]"
      >
        {children}
      </motion.div>
    </div>
  );
}
