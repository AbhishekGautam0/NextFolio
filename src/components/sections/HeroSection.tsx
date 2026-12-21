"use client";

import Link from 'next/link';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { SOCIAL_LINKS } from '@/lib/constants';
import { ProfileOrbit3D } from '@/components/motion/ProfileOrbit3D';
import { useState, useEffect } from 'react';

const HeroScene3D = dynamic(
  () => import('@/components/three/HeroScene3D').then((m) => m.HeroScene3D),
  { ssr: false }
);

const TITLES = [
  "End-to-End Shopify Developer",
  "GA4 & Shopify Web Pixels Specialist",
  "Custom Theme & Speed Engineer",
  "Frontend & CRO Developer",
];

export function HeroSection() {
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentTitleIndex((prevIndex) => (prevIndex + 1) % TITLES.length);
    }, 3500);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[calc(100svh-4rem)] md:min-h-[calc(100vh-5rem)] flex flex-col justify-center items-center overflow-hidden
                 bg-gradient-to-br from-background via-secondary/60 to-background
                 dark:from-background dark:via-secondary/25 dark:to-background
                 pt-6 sm:pt-10 pb-12 sm:pb-16 md:pb-24"
    >
      {/* Subtle architectural motion-graphics grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-motion-grid opacity-40 dark:opacity-25 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
      />

      {/* Ambient gradient blobs (strictly clipped by overflow-hidden on section) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-20 w-64 h-64 sm:w-96 sm:h-96 md:w-[28rem] md:h-[28rem] rounded-full bg-primary/15 dark:bg-purple-600/20 blur-3xl animate-pulse-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -right-10 w-60 h-60 sm:w-80 sm:h-80 md:w-[26rem] md:h-[26rem] rounded-full bg-accent/15 dark:bg-pink-500/20 blur-3xl animate-pulse-slow"
      />

      {/* Interactive WebGL 3D Scene (softer on mobile for crisp readability & 60fps) */}
      <HeroScene3D className="absolute inset-0 z-0 w-full h-full opacity-55 md:opacity-100" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 min-w-0">
        <div className="grid md:grid-cols-2 gap-8 md:gap-8 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center md:items-start text-center md:text-left order-2 md:order-1 space-y-3.5 md:space-y-5 min-w-0"
          >
            {/* Availability Motion Pill */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.08, duration: 0.45 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-card/85 dark:bg-card/70 backdrop-blur-md border border-primary/25 dark:border-pink-400/25 shadow-sm text-[11px] sm:text-xs font-medium text-foreground max-w-full"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="truncate">Available for Shopify Projects</span>
              <Sparkles className="w-3.5 h-3.5 text-primary dark:text-pink-400 shrink-0" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.14, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12] break-words w-full"
            >
              Hi, I&apos;m{' '}
              <span className="text-primary dark:bg-gradient-to-r dark:from-purple-400 dark:via-pink-500 dark:to-orange-400 dark:text-transparent dark:bg-clip-text animate-gradient-shift">
                Abhishek Gautam
              </span>
            </motion.h1>

            {/* Kinetic role headline (wraps cleanly on narrow screens) */}
            <div className="min-h-[2.25rem] sm:min-h-[2.5rem] flex items-center justify-center md:justify-start w-full">
              <AnimatePresence mode="wait">
                <motion.p
                  key={TITLES[currentTitleIndex]}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="text-base sm:text-xl md:text-2xl font-semibold text-primary dark:bg-gradient-to-r dark:from-purple-400 dark:via-pink-500 dark:to-orange-400 dark:text-transparent dark:bg-clip-text leading-snug"
                >
                  {TITLES[currentTitleIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24, duration: 0.5 }}
              className="text-sm sm:text-base text-muted-foreground max-w-lg mx-auto md:mx-0 leading-relaxed"
            >
              I handle everything your Shopify store needs end-to-end — from pixel-perfect custom themes, app replacements, and speed optimization to <span className="font-semibold text-foreground">GA4</span>, <span className="font-semibold text-foreground">Customer Events</span>, <span className="font-semibold text-foreground">Web Pixels</span>, and conversion tracking.
            </motion.p>

            {/* Quick Proof Strip */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="flex flex-wrap gap-1.5 sm:gap-2 justify-center md:justify-start text-[11px] sm:text-xs font-medium text-muted-foreground"
            >
              {['100+ Stores Built', 'GA4 & Web Pixels', 'Speed & CRO', 'Ongoing Support'].map((item) => (
                <span
                  key={item}
                  className="px-2.5 py-1 rounded-full bg-card/75 border border-border/70 backdrop-blur-sm"
                >
                  {item}
                </span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.36, duration: 0.5 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-center justify-center md:justify-start pt-2 w-full sm:w-auto"
            >
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 transition-all duration-300 dark:bg-gradient-to-r dark:from-purple-600 dark:via-pink-600 dark:to-orange-500 dark:text-white dark:border-0"
              >
                <Link href="/#portfolio" className="inline-flex items-center justify-center gap-2">
                  View My Work <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full sm:w-auto bg-card/65 backdrop-blur-md shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
              >
                <Link href="/#services">See All Services</Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.44, duration: 0.45 }}
              className="flex gap-2 justify-center md:justify-start pt-1"
            >
              {SOCIAL_LINKS.map((item) => (
                <Button
                  key={item.name}
                  variant="ghost"
                  size="icon"
                  asChild
                  className="rounded-full bg-card/55 backdrop-blur-sm border border-border/60 text-muted-foreground hover:text-primary dark:hover:text-pink-400 hover:border-primary/40 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <Link href={item.href} target="_blank" rel="noopener noreferrer">
                    {item.icon && <item.icon className="h-5 w-5" />}
                    <span className="sr-only">{item.name}</span>
                  </Link>
                </Button>
              ))}
            </motion.div>
          </motion.div>

          {/* Right 3D Orbital Portrait Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center order-1 md:order-2 min-w-0 w-full"
          >
            <ProfileOrbit3D />
          </motion.div>
        </div>
      </div>

      {/* Properly anchored scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-1"
      >
        <Link
          href="/#about"
          aria-label="Scroll to about section"
          className="flex flex-col items-center gap-1 text-muted-foreground hover:text-primary dark:hover:text-pink-400 transition-colors"
        >
          <span className="text-[10px] uppercase tracking-[0.22em] font-medium">Scroll</span>
          <ArrowDown className="h-5 w-5 animate-bounce" />
        </Link>
      </motion.div>
    </section>
  );
}
