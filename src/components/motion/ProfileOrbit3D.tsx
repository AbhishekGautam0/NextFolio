"use client";

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import Image from 'next/image';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Activity, GaugeCircle, Sparkles, Store } from 'lucide-react';

const ORBIT_BADGES = [
  {
    label: 'Shopify Plus',
    icon: Store,
    position: 'top-3 -left-6 lg:-left-10',
    depth: 45,
    delay: 0,
  },
  {
    label: 'GA4 & Pixels',
    icon: Activity,
    position: 'bottom-6 -left-4 lg:-left-8',
    depth: 58,
    delay: 0.9,
  },
  {
    label: '95+ Speed',
    icon: GaugeCircle,
    position: 'top-10 -right-6 lg:-right-10',
    depth: 52,
    delay: 1.6,
  },
  {
    label: '100+ Stores',
    icon: Sparkles,
    position: 'bottom-3 -right-4 lg:-right-8',
    depth: 40,
    delay: 2.3,
  },
];

/**
 * 3D interactive portrait centerpiece.
 * - On desktop (md+): cursor-tilted 3D frame with counter-rotating orbital rings
 *   and floating glassmorphic tech badges at distinct Z depths.
 * - On mobile (< md): cleanly contained circular portrait with subtle aura and
 *   a neat, zero-overflow 2x2 badge grid underneath.
 */
export function ProfileOrbit3D() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [enableTilt, setEnableTilt] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 768px)');
    const update = () => setEnableTilt(mql.matches);
    update();
    mql.addEventListener('change', update);
    return () => mql.removeEventListener('change', update);
  }, []);

  const rawX = useMotionValue(0.5);
  const rawY = useMotionValue(0.5);
  const smoothX = useSpring(rawX, { stiffness: 160, damping: 20 });
  const smoothY = useSpring(rawY, { stiffness: 160, damping: 20 });
  const rotateX = useTransform(smoothY, [0, 1], [12, -12]);
  const rotateY = useTransform(smoothX, [0, 1], [-12, 12]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!enableTilt) return;
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width);
    rawY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    if (!enableTilt) return;
    rawX.set(0.5);
    rawY.set(0.5);
  };

  return (
    <div className="flex flex-col items-center w-full max-w-full">
      <div
        ref={stageRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={enableTilt ? { perspective: 1200 } : undefined}
        className="relative flex items-center justify-center w-52 h-52 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-96 lg:h-96 mx-auto shrink-0"
      >
        <motion.div
          style={
            enableTilt
              ? { rotateX, rotateY, transformStyle: 'preserve-3d' }
              : undefined
          }
          className="relative w-full h-full flex items-center justify-center"
        >
          {/* Ambient glowing aura (kept tight inside container on mobile) */}
          <div
            aria-hidden="true"
            className="absolute inset-4 md:inset-6 rounded-full bg-gradient-to-tr from-primary/30 via-accent/20 to-primary/15 dark:from-purple-600/35 dark:via-pink-500/30 dark:to-orange-500/25 blur-2xl md:blur-3xl animate-pulse-slow"
          />

          {/* Outer rotating motion-graphic orbit ring */}
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full border border-dashed border-primary/40 dark:border-pink-400/40 animate-orbit-slow pointer-events-none"
          >
            <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-primary dark:bg-pink-400 shadow-[0_0_10px_currentColor]" />
          </div>

          {/* Secondary tilted counter-rotating ring (md+ only to keep mobile crisp) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute inset-3 rounded-full border border-primary/30 dark:border-purple-400/35 animate-orbit-reverse pointer-events-none"
          >
            <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-accent dark:bg-orange-400 shadow-[0_0_10px_currentColor]" />
          </div>

          {/* Portrait Ring & Image */}
          <div className="relative w-44 h-44 sm:w-52 sm:h-52 md:w-60 md:h-60 lg:w-72 lg:h-72 rounded-full p-1.5 bg-gradient-to-tr from-primary via-accent/70 to-primary/40 dark:from-purple-500 dark:via-pink-500 dark:to-orange-500 shadow-[0_20px_48px_-14px_hsl(var(--primary)/0.45)] animate-gradient-shift">
            <div className="relative w-full h-full rounded-full overflow-hidden bg-background ring-2 ring-background/90 group">
              <Image
                src="/Profile/profile-pic.png"
                alt="Abhishek Gautam - Shopify Developer"
                fill
                sizes="(max-width: 640px) 176px, (max-width: 768px) 208px, (max-width: 1024px) 240px, 288px"
                priority
                data-ai-hint="profile picture"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/25 opacity-60 pointer-events-none"
              />
            </div>
          </div>

          {/* Floating orbital badges on md+ desktop */}
          {ORBIT_BADGES.map((badge) => (
            <motion.div
              key={badge.label}
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 4.4,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: badge.delay,
              }}
              className={`hidden md:flex absolute ${badge.position} z-30 items-center gap-2 px-3 py-1.5 lg:px-3.5 lg:py-2 rounded-full bg-card/85 dark:bg-card/80 backdrop-blur-md border border-primary/25 dark:border-pink-400/25 shadow-lg text-xs font-semibold text-foreground whitespace-nowrap`}
            >
              <badge.icon className="w-3.5 h-3.5 text-primary dark:text-pink-400 shrink-0" />
              <span>{badge.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Neat zero-overflow 2x2 badge grid on mobile (< md) */}
      <div className="grid grid-cols-2 gap-2 mt-4 w-full max-w-[290px] sm:max-w-[330px] md:hidden">
        {ORBIT_BADGES.map((badge, i) => (
          <motion.div
            key={badge.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 + i * 0.06, duration: 0.4 }}
            className="flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-full bg-card/85 dark:bg-card/75 backdrop-blur-md border border-primary/25 dark:border-pink-400/25 shadow-sm text-[11px] font-semibold text-foreground"
          >
            <badge.icon className="w-3.5 h-3.5 text-primary dark:text-pink-400 shrink-0" />
            <span className="truncate">{badge.label}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
