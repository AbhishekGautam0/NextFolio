"use client";

import { motion, useScroll, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

/**
 * Global motion-graphics chrome:
 * - Scroll progress neon/terracotta bar along the top viewport edge
 * - Subtle desktop cursor-following ambient radial spotlight
 */
export function MotionGraphicsShell() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  const [cursor, setCursor] = useState<{ x: number; y: number; active: boolean }>({
    x: -400,
    y: -400,
    active: false,
  });

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    const onMove = (e: PointerEvent) => {
      setCursor({ x: e.clientX, y: e.clientY, active: true });
    };
    const onLeave = () => {
      setCursor((prev) => ({ ...prev, active: false }));
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <>
      {/* Scroll progress indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-primary via-accent to-primary/70 dark:from-purple-500 dark:via-pink-500 dark:to-orange-500 shadow-[0_0_12px_hsl(var(--primary)/0.6)] pointer-events-none"
      />

      {/* Ambient cursor glow (desktop only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-500 hidden md:block"
        style={{
          opacity: cursor.active ? 1 : 0,
          background: `radial-gradient(520px circle at ${cursor.x}px ${cursor.y}px, hsl(var(--primary) / 0.08), transparent 65%)`,
        }}
      />
    </>
  );
}
