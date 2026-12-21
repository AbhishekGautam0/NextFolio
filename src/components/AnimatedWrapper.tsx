"use client";

import type { ReactNode } from 'react';
import { motion, type Variants } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';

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

const variantsMap: Record<AnimationType, Variants> = {
  "fade-in": {
    hidden: { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0 },
  },
  "slide-up": {
    hidden: { opacity: 0, y: 32, scale: 0.98 },
    visible: { opacity: 1, y: 0, scale: 1 },
  },
  "slide-left": {
    hidden: { opacity: 0, x: 44, rotateY: -6 },
    visible: { opacity: 1, x: 0, rotateY: 0 },
  },
  "slide-right": {
    hidden: { opacity: 0, x: -44, rotateY: 6 },
    visible: { opacity: 1, x: 0, rotateY: 0 },
  },
  "zoom-3d": {
    hidden: { opacity: 0, scale: 0.88, rotateX: 10, y: 24 },
    visible: { opacity: 1, scale: 1, rotateX: 0, y: 0 },
  },
  "flip-up": {
    hidden: { opacity: 0, rotateX: 16, y: 30, transformOrigin: 'bottom center' },
    visible: { opacity: 1, rotateX: 0, y: 0, transformOrigin: 'bottom center' },
  },
};

export function AnimatedWrapper({
  children,
  className,
  animationType = "fade-in",
  delay,
  once = true,
  threshold = 0.12,
}: AnimatedWrapperProps) {
  const isMobile = useIsMobile();

  let effectiveAnimationType: AnimationType = animationType;
  if (isMobile && (animationType === "slide-left" || animationType === "slide-right")) {
    effectiveAnimationType = "slide-up";
  }

  const chosenVariants = variantsMap[effectiveAnimationType];
  const delaySeconds = parseDelaySeconds(delay);

  return (
    <div style={{ perspective: 1000 }} className={cn(className)}>
      <motion.div
        variants={chosenVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once, amount: threshold }}
        transition={{
          duration: 0.65,
          delay: delaySeconds,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
