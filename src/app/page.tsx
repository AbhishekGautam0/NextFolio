import { HeroSection } from '@/components/sections/HeroSection';
import { TechMarquee } from '@/components/motion/TechMarquee';
import { AboutContent } from '@/components/sections/AboutContent';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { PortfolioGrid } from '@/components/portfolio/PortfolioGrid';
import { ContactInfo } from '@/components/sections/ContactInfo';
import { AnimatedWrapper } from '@/components/AnimatedWrapper';
import type { Metadata } from 'next';
import { SITE_TITLE, SITE_DESCRIPTION } from '@/lib/constants';

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
};

export default function HomePage() {
  return (
    <>
      {/* Hero Section with Interactive 3D WebGL Scene */}
      <HeroSection />

      {/* Kinetic Motion-Graphics Specialty Marquee */}
      <TechMarquee />

      {/* About Section */}
      <div className="relative bg-gradient-to-br from-secondary via-background to-background dark:from-secondary/30 dark:via-background dark:to-background overflow-x-clip">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-motion-grid opacity-30 dark:opacity-20" />
        <div className="relative z-10">
          <AboutContent />
        </div>
      </div>

      {/* End-to-End Shopify Services Section */}
      <div className="relative bg-background overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-primary/10 dark:bg-purple-500/10 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-accent/10 dark:bg-orange-500/10 blur-3xl" />
        <div className="relative z-10">
          <ServicesSection />
        </div>
      </div>

      {/* Experience Section - Animated 3D Timeline */}
      <div className="relative bg-gradient-to-br from-secondary/50 via-background to-background dark:from-secondary/25 dark:via-background dark:to-background overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary/10 dark:bg-pink-500/10 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-accent/10 dark:bg-purple-500/10 blur-3xl" />
        <div className="relative z-10">
          <ExperienceSection />
        </div>
      </div>

      {/* Portfolio Section */}
      <section id="portfolio" className="relative py-12 sm:py-16 md:py-24 bg-background overflow-x-clip">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-motion-grid opacity-25 dark:opacity-20" />
        <div className="container relative z-10 mx-auto px-4 sm:px-6 min-w-0">
          <AnimatedWrapper animationType="zoom-3d">
            <div className="text-center mb-12 sm:mb-16">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-primary dark:text-pink-400 mb-3">
                Selected Works
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-3 text-primary dark:bg-gradient-to-r dark:from-purple-500 dark:via-pink-500 dark:to-orange-500 dark:text-transparent dark:bg-clip-text">
                My Portfolio
              </h2>
              <p className="text-sm sm:text-lg text-muted-foreground text-center max-w-2xl mx-auto">
                Here are some of the Shopify storefronts I&apos;ve crafted. Tap or click any project for full details.
              </p>
            </div>
          </AnimatedWrapper>
          <PortfolioGrid />
        </div>
      </section>

      {/* Contact Section */}
      <div className="relative bg-gradient-to-br from-secondary via-background to-background dark:from-secondary/30 dark:via-background dark:to-background overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-motion-grid opacity-20" />
        <div className="relative z-10">
          <ContactInfo />
        </div>
      </div>
    </>
  );
}
