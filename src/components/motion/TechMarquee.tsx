"use client";

import { Sparkles } from 'lucide-react';

const MARQUEE_ITEMS = [
  'Shopify Plus Development',
  'Custom Liquid Themes',
  'GA4 Ecommerce Tracking',
  'Shopify Customer Events',
  'Web Pixels API',
  'Figma to Shopify',
  'Speed & Core Web Vitals',
  'App Replacement & APIs',
  'GTM & Meta/Google Pixels',
  'Conversion Rate Optimization',
];

/**
 * Seamless infinite kinetic ribbon inspired by broadcast motion-graphics lowers.
 * Pauses gently on hover for readability.
 */
export function TechMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-label="Core specialties"
      className="relative w-full overflow-hidden border-y border-border/70 bg-card/55 dark:bg-secondary/35 backdrop-blur-sm py-3.5 sm:py-4 group"
    >
      {/* Edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10 bg-gradient-to-r from-background to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10 bg-gradient-to-l from-background to-transparent"
      />

      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {repeated.map((label, idx) => (
          <div
            key={`${label}-${idx}`}
            className="flex items-center gap-4 sm:gap-6 px-4 sm:px-6 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-foreground/80 whitespace-nowrap"
          >
            <span className="transition-colors duration-300 group-hover:text-primary dark:group-hover:text-pink-400">
              {label}
            </span>
            <Sparkles className="w-3.5 h-3.5 text-primary/70 dark:text-pink-400/80 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
