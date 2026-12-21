"use client";

import Link from 'next/link';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Code2,
  GaugeCircle,
  Plug,
  ShieldCheck,
  Store,
} from 'lucide-react';
import { AnimatedWrapper } from '@/components/AnimatedWrapper';
import { TiltCard3D } from '@/components/motion/TiltCard3D';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const SERVICES = [
  {
    title: 'Complete Store Builds',
    icon: Store,
    tagline: 'From Figma to launch-ready',
    points: [
      'Custom responsive Shopify & Shopify Plus stores',
      'Pixel-perfect Figma to Liquid theme development',
      'Mobile-first UX structured for high conversion',
    ],
  },
  {
    title: 'Custom Code & Features',
    icon: Code2,
    tagline: 'Replace bloated apps cleanly',
    points: [
      'Custom sections, cart drawers, upsells & bundles',
      'Theme upgrades without breaking live storefronts',
      'Reusable Liquid components built for easy editing',
    ],
  },
  {
    title: 'GA4, Customer Events & Pixels',
    icon: Activity,
    tagline: 'Accurate tracking that drives ROAS',
    points: [
      'GA4 & GTM enhanced ecommerce event tracking',
      'Shopify Customer Events & custom Web Pixels API',
      'Meta Pixel/CAPI, Google Ads & TikTok conversion setup',
    ],
  },
  {
    title: 'Speed & Core Web Vitals',
    icon: GaugeCircle,
    tagline: 'Faster loads, higher sales',
    points: [
      'Lighthouse & GTmetrix performance auditing',
      'Liquid refactoring, lazy loading & script cleanup',
      'Caching and render-blocking optimization',
    ],
  },
  {
    title: 'Apps, APIs & Migrations',
    icon: Plug,
    tagline: 'Connect your entire stack',
    points: [
      'Third-party app, CRM, Klaviyo & payment integrations',
      'Store redesigns, data cleanup & theme migrations',
      'SEO structure, schema & CRO experiment support',
    ],
  },
  {
    title: 'Audits, Fixes & Retainers',
    icon: ShieldCheck,
    tagline: 'Your long-term Shopify partner',
    points: [
      'Fast bug fixes and cross-browser/device QA',
      'Full technical & tracking health audits',
      'Ongoing updates and priority developer support',
    ],
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-12 sm:py-16 md:py-24 overflow-x-clip">
      <div className="container mx-auto px-4 sm:px-6 min-w-0">
        <AnimatedWrapper animationType="zoom-3d">
          <div className="text-center mb-12 sm:mb-16">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-primary dark:text-pink-400 mb-3">
              Full-Service Shopify Partner
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-3 text-primary dark:bg-gradient-to-r dark:from-purple-500 dark:via-pink-500 dark:to-orange-500 dark:text-transparent dark:bg-clip-text">
              Everything Your Store Needs
            </h2>
            <p className="text-md sm:text-lg text-muted-foreground text-center max-w-3xl mx-auto">
              Whether you&apos;re launching from scratch, speeding up an existing theme, or fixing GA4 &amp; Shopify Web Pixel tracking—I handle your storefront end-to-end.
            </p>
          </div>
        </AnimatedWrapper>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {SERVICES.map((service, index) => (
            <AnimatedWrapper
              key={service.title}
              animationType="flip-up"
              delay={index * 0.06}
            >
              <TiltCard3D maxTilt={6} scale={1.02}>
                <Card className="h-full shadow-lg hover:shadow-2xl hover:border-primary/40 dark:hover:border-pink-500/40 transition-all duration-300 group border border-border/70 bg-card/90 backdrop-blur-sm flex flex-col">
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 dark:bg-pink-500/15 text-primary dark:text-pink-400 group-hover:scale-110 transition-transform duration-300">
                        <service.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <CardTitle className="text-lg sm:text-xl text-primary dark:bg-gradient-to-r dark:from-purple-400 dark:via-pink-500 dark:to-orange-400 dark:text-transparent dark:bg-clip-text">
                          {service.title}
                        </CardTitle>
                        <p className="text-xs font-medium text-muted-foreground">
                          {service.tagline}
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0 flex-grow">
                    <ul className="space-y-2.5 text-sm text-muted-foreground">
                      {service.points.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <CheckCircle2 className="h-4 w-4 text-primary dark:text-pink-400 shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </TiltCard3D>
            </AnimatedWrapper>
          ))}
        </div>

        {/* Client Conversion Callout */}
        <AnimatedWrapper animationType="slide-up" delay={0.2} className="mt-12 sm:mt-14">
          <div className="rounded-2xl border border-primary/25 dark:border-pink-500/25 bg-gradient-to-r from-primary/10 via-card/90 to-accent/10 dark:from-purple-500/15 dark:via-card/85 dark:to-orange-500/15 backdrop-blur-md p-5 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6 shadow-xl">
            <div className="text-center md:text-left min-w-0">
              <h3 className="text-lg sm:text-2xl font-bold text-foreground mb-1.5">
                Need one reliable developer for your entire Shopify store?
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground max-w-2xl">
                From quick fixes and pixel tracking audits to full store builds and ongoing monthly support—let&apos;s scale your store together.
              </p>
            </div>
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto shrink-0 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 dark:bg-gradient-to-r dark:from-purple-600 dark:via-pink-600 dark:to-orange-500 dark:text-white dark:border-0"
            >
              <Link href="/#contact" className="inline-flex items-center gap-2">
                Discuss Your Store <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </AnimatedWrapper>
      </div>
    </section>
  );
}
