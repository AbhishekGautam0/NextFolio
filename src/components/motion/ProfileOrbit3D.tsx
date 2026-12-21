"use client";

import { useRef, type MouseEvent } from 'react';
import Image from 'next/image';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Activity, GaugeCircle, Sparkles, Store } from 'lucide-react';

const ORBIT_BADGES = [
  {
    label: 'Shopify Plus',
    icon: Store,
    position: 'top-3 -left-4 sm:-left-10',
    depth: 45,
    delay: 0,
  },
  {
    label: 'GA4 & Pixels',
    icon: Activity,
    position: 'bottom-6 -left-3 sm:-left-8',
    depth: 58,
    delay: 0.9,
  },
  {
    label: '95+ Speed',
    icon: GaugeCircle,
    position: 'top-10 -right-4 sm:-right-10',
    depth: 52,
    delay: 1.6,
  },
  {
    label: '100+ Stores',
    icon: Sparkles,
    position: 'bottom-3 -right-3 sm:-right-8',
    depth: 40,
    delay: 2.3,
  },
];

/**
 * 3D interactive portrait centerpiece with cursor-tilted depth frame,
 * counter-rotating motion-graphic orbital rings, and floating tech chips.
 */
export function ProfileOrbit3D() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const rawX = useMotionValue(0.5);
  const rawY = useMotionValue(0.5);

  const smoothX = useSpring(rawX, { stiffness: 160, damping: 20 });
  const smoothY = useSpring(rawY, { stiffness: 160, damping: 20 });

  const rotateX = useTransform(smoothY, [0, 1], [12, -12]);
  const rotateY = useTransform(smoothX, [0, 1], [-12, 12]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width);
    rawY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    rawX.set(0.5);
    rawY.set(0.5);
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1200 }}
      className="relative flex items-center justify-center w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 mx-auto"
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative w-full h-full flex items-center justify-center"
      >
        {/* Ambient glowing aura */}
        <div
          aria-hidden="true"
          className="absolute inset-6 rounded-full bg-gradient-to-tr from-primary/35 via-accent/25 to-primary/20 dark:from-purple-600/40 dark:via-pink-500/35 dark:to-orange-500/30 blur-3xl animate-pulse-slow"
          style={{ transform: 'translateZ(-30px)' }}
        />

        {/* Outer rotating motion-graphic orbit ring */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full border border-dashed border-primary/40 dark:border-pink-400/40 animate-orbit-slow pointer-events-none"
          style={{ transform: 'translateZ(10px) rotateX(68deg)' }}
        >
          <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary dark:bg-pink-400 shadow-[0_0_12px_currentColor]" />
        </div>

        {/* Secondary tilted counter-rotating ring */}
        <div
          aria-hidden="true"
          className="absolute inset-3 rounded-full border border-primary/30 dark:border-purple-400/35 animate-orbit-reverse pointer-events-none"
          style={{ transform: 'translateZ(16px) rotateY(22deg) rotateX(56deg)' }}
        >
          <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-accent dark:bg-orange-400 shadow-[0_0_10px_currentColor]" />
        </div>

        {/* 3D Portrait Ring & Image */}
        <div
          style={{ transform: 'translateZ(24px)' }}
          className="relative w-52 h-52 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 rounded-full p-1.5 bg-gradient-to-tr from-primary via-accent/70 to-primary/40 dark:from-purple-500 dark:via-pink-500 dark:to-orange-500 shadow-[0_24px_60px_-15px_hsl(var(--primary)/0.45)] animate-gradient-shift"
        >
          <div className="relative w-full h-full rounded-full overflow-hidden bg-background ring-2 ring-background/90 group">
            <Image
              src="/Profile/profile-pic.png"
              alt="Abhishek Gautam - Shopify Developer"
              fill
              sizes="(max-width: 640px) 208px, (max-width: 768px) 224px, (max-width: 1024px) 256px, 288px"
              priority
              data-ai-hint="profile picture"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {/* Soft glass sheen across portrait */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/25 opacity-60 pointer-events-none"
            />
          </div>
        </div>

        {/* Floating 3D glassmorphic tech badges */}
        {ORBIT_BADGES.map((badge) => (
          <motion.div
            key={badge.label}
            style={{ transform: `translateZ(${badge.depth}px)` }}
            animate={{ y: [0, -7, 0] }}
            transition={{
              duration: 4.2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: badge.delay,
            }}
            className={`absolute ${badge.position} z-30 flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-full bg-card/85 dark:bg-card/80 backdrop-blur-md border border-primary/25 dark:border-pink-400/25 shadow-lg text-[11px] sm:text-xs font-semibold text-foreground whitespace-nowrap`}
          >
            <badge.icon className="w-3.5 h-3.5 text-primary dark:text-pink-400" />
            <span>{badge.label}</span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
