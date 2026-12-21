"use client";

import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { cn } from '@/lib/utils';

interface TiltCard3DProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glare?: boolean;
  scale?: number;
}

/**
 * Interactive 3D perspective tilt card on hover-capable desktop pointers.
 * Gracefully degrades to a crisp, zero-overflow static wrapper on touch/mobile
 * devices for silky 60fps scrolling.
 */
export function TiltCard3D({
  children,
  className,
  maxTilt = 8,
  glare = true,
  scale = 1.02,
}: TiltCard3DProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [hovered, setHovered] = useState(false);
  const [canTilt, setCanTilt] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 768px)');
    const update = () => setCanTilt(mql.matches);
    update();
    mql.addEventListener('change', update);
    return () => mql.removeEventListener('change', update);
  }, []);

  const rawX = useMotionValue(0.5);
  const rawY = useMotionValue(0.5);

  const smoothX = useSpring(rawX, { stiffness: 220, damping: 24, mass: 0.5 });
  const smoothY = useSpring(rawY, { stiffness: 220, damping: 24, mass: 0.5 });

  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);
  const glareX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const glareY = useTransform(smoothY, [0, 1], ['0%', '100%']);
  const glareBackground = useTransform(
    [glareX, glareY],
    ([gx, gy]) =>
      `radial-gradient(360px circle at ${gx} ${gy}, hsl(var(--primary) / 0.16), transparent 62%)`
  );

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!canTilt) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    rawX.set(Math.min(Math.max(x, 0), 1));
    rawY.set(Math.min(Math.max(y, 0), 1));
  };

  const handleMouseEnter = () => {
    if (!canTilt) return;
    setHovered(true);
  };

  const handleMouseLeave = () => {
    if (!canTilt) return;
    setHovered(false);
    rawX.set(0.5);
    rawY.set(0.5);
  };

  if (!canTilt) {
    return (
      <div className={cn('h-full min-w-0 transition-transform duration-200 active:scale-[0.99]', className)}>
        {children}
      </div>
    );
  }

  return (
    <div style={{ perspective: 1100 }} className={cn('h-full min-w-0', className)}>
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        whileHover={{ scale }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        className="relative h-full will-change-transform rounded-lg"
      >
        {children}

        {glare && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-lg transition-opacity duration-300 z-20"
            style={{
              opacity: hovered ? 1 : 0,
              background: glareBackground,
            }}
          />
        )}
      </motion.div>
    </div>
  );
}
