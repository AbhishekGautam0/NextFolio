"use client";

import Image from 'next/image';
import { SKILLS_DATA } from '@/lib/constants';
import { AnimatedWrapper } from '@/components/AnimatedWrapper';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TiltCard3D } from '@/components/motion/TiltCard3D';

export function AboutContent() {
  return (
    <section id="about" className="py-12 sm:py-16 md:py-24 overflow-x-clip">
      <div className="container mx-auto px-4 sm:px-6 min-w-0">
        <AnimatedWrapper animationType="zoom-3d">
          <div className="text-center mb-10 sm:mb-14">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-primary dark:text-pink-400 mb-3">
              Introduction
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-3 text-primary dark:bg-gradient-to-r dark:from-purple-500 dark:via-pink-500 dark:to-orange-500 dark:text-transparent dark:bg-clip-text">
              About Me
            </h2>
            <p className="text-md sm:text-lg text-muted-foreground text-center max-w-3xl mx-auto">
              A glimpse into my journey, skills, and passion for high-performing web experiences.
            </p>
          </div>
        </AnimatedWrapper>

        <div className="grid md:grid-cols-5 gap-8 md:gap-12 items-center mb-12 md:mb-20 min-w-0">
          <AnimatedWrapper animationType="slide-right" className="md:col-span-2 w-full">
            <TiltCard3D maxTilt={10} scale={1.03} className="max-w-[260px] sm:max-w-sm mx-auto w-full">
              <div className="relative w-full aspect-square rounded-2xl p-1.5 bg-gradient-to-br from-primary/60 via-accent/30 to-primary/20 dark:from-purple-500/70 dark:via-pink-500/60 dark:to-orange-500/60 shadow-2xl">
                <div className="relative w-full h-full rounded-[0.85rem] overflow-hidden bg-card group">
                  <Image
                    src="/Profile/profile-pic.png"
                    alt="Abhishek Gautam at work"
                    fill
                    sizes="(max-width: 640px) 320px, 384px"
                    data-ai-hint="profile picture"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>
            </TiltCard3D>
          </AnimatedWrapper>

          <AnimatedWrapper animationType="slide-left" className="md:col-span-3">
            <div className="space-y-4 text-center md:text-left">
              <h3 className="text-2xl sm:text-3xl font-semibold text-primary dark:bg-gradient-to-r dark:from-purple-500 dark:via-pink-500 dark:to-orange-500 dark:text-transparent dark:bg-clip-text">
                My Journey &amp; Who I Am
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                I’m a <span className="font-semibold text-primary">full-service Shopify developer</span> with deep expertise in <span className="font-semibold text-primary">Liquid</span>, <span className="font-semibold text-primary">custom themes</span>, <span className="font-semibold text-primary">Figma to Shopify</span> builds, and <span className="font-semibold text-primary">performance optimization</span>. Having delivered over <span className="font-semibold text-primary">100+ Shopify stores</span>, I take complete ownership of a storefront—from custom feature engineering and replacing bloated apps to implementing <span className="font-semibold text-primary">GA4</span>, <span className="font-semibold text-primary">GTM</span>, <span className="font-semibold text-primary">Shopify Customer Events</span>, and <span className="font-semibold text-primary">Web Pixels</span> for accurate conversion tracking.
              </p>
              <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                From launch day to ongoing growth, CRO, bug fixes, and scaling—consider me your one-stop partner for everything Shopify.
              </p>
            </div>
          </AnimatedWrapper>
        </div>

        <AnimatedWrapper animationType="fade-in">
          <h3 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-10 text-primary dark:bg-gradient-to-r dark:from-purple-500 dark:via-pink-500 dark:to-orange-500 dark:text-transparent dark:bg-clip-text">
            Technical Skills
          </h3>
        </AnimatedWrapper>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
          {SKILLS_DATA.map((skill, index) => (
            <AnimatedWrapper
              key={skill.name}
              animationType="flip-up"
              delay={index * 0.05}
            >
              <TiltCard3D maxTilt={8} scale={1.03}>
                <Card className="h-full shadow-lg hover:shadow-2xl hover:border-primary/40 dark:hover:border-pink-500/40 transition-all duration-300 group border border-border/70 bg-card/85 backdrop-blur-sm">
                  <CardHeader className="flex flex-row items-center gap-3 sm:gap-4 space-y-0 pb-2 sm:pb-3 pt-4 sm:pt-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 dark:bg-pink-500/15 text-primary dark:text-pink-400 group-hover:scale-110 transition-transform duration-300">
                      <skill.icon className="h-5 w-5 sm:h-6 sm:w-6" />
                    </div>
                    <CardTitle className="text-md sm:text-lg font-semibold text-primary dark:bg-gradient-to-r dark:from-purple-400 dark:via-pink-500 dark:to-orange-400 dark:text-transparent dark:bg-clip-text">
                      {skill.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0 pb-4 sm:pb-5">
                    {skill.level && (
                      <Badge variant="secondary" className="mb-2 font-medium text-xs sm:text-sm">
                        {skill.level}
                      </Badge>
                    )}
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {skill.desc}
                    </p>
                  </CardContent>
                </Card>
              </TiltCard3D>
            </AnimatedWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
