"use client";

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { EXPERIENCE_DATA } from '@/lib/constants';
import { AnimatedWrapper } from '@/components/AnimatedWrapper';
import { Card, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TiltCard3D } from '@/components/motion/TiltCard3D';

export function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 30%'],
  });
  const railScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  // Display newest roles first so current position appears at the top
  const orderedExperience = [...EXPERIENCE_DATA].reverse();

  return (
    <section id="experience" className="py-12 sm:py-16 md:py-24 overflow-x-clip">
      <div className="container mx-auto px-4 sm:px-6 min-w-0">
        <AnimatedWrapper animationType="zoom-3d">
          <div className="text-center mb-10 sm:mb-16">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-primary dark:text-pink-400 mb-3">
              Career Timeline
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-3 text-primary dark:bg-gradient-to-r dark:from-purple-500 dark:via-pink-500 dark:to-orange-500 dark:text-transparent dark:bg-clip-text">
              My Experience
            </h2>
            <p className="text-sm sm:text-lg text-muted-foreground text-center max-w-3xl mx-auto">
              My professional background and hands-on Shopify engineering journey.
            </p>
          </div>
        </AnimatedWrapper>

        <div ref={timelineRef} className="relative pl-7 md:pl-10 min-w-0">
          {/* Track background rail */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 md:left-3 w-[2px] bg-border/80 rounded-full"
          />
          {/* Scroll-drawn glowing progress rail */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: railScaleY }}
            className="absolute top-2 bottom-2 left-2 md:left-3 w-[2px] origin-top rounded-full bg-gradient-to-b from-primary via-accent to-primary/60 dark:from-purple-500 dark:via-pink-500 dark:to-orange-500 shadow-[0_0_12px_hsl(var(--primary)/0.55)]"
          />

          <div className="space-y-6 sm:space-y-8 md:space-y-10 min-w-0">
            {orderedExperience.map((exp, index) => {
              const isCurrent = /present/i.test(exp.duration);
              return (
                <div key={`${exp.company}-${exp.duration}`} className="relative min-w-0">
                  {/* Pulsing timeline node aligned directly over the rail */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[27px] md:-left-[35px] top-7 flex h-4 w-4 items-center justify-center"
                  >
                    {isCurrent && (
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500/60 opacity-75" />
                    )}
                    <span
                      className={`relative inline-flex h-3 w-3 rounded-full ring-4 ring-background ${
                        isCurrent ? 'bg-emerald-500' : 'bg-primary dark:bg-pink-500'
                      }`}
                    />
                  </span>

                  <AnimatedWrapper
                    animationType={index % 2 === 0 ? 'slide-left' : 'slide-right'}
                    delay={index * 0.08}
                  >
                    <TiltCard3D maxTilt={4} scale={1.01}>
                      <Card className="shadow-xl hover:shadow-2xl hover:border-primary/40 dark:hover:border-pink-500/40 transition-all duration-300 overflow-hidden group bg-card/90 backdrop-blur-sm min-w-0">
                        <div className="md:flex min-w-0">
                          <div className="md:w-1/3 bg-primary/5 dark:bg-primary/15 p-4 sm:p-6 flex flex-col items-center justify-center text-center border-b md:border-b-0 md:border-r border-border group-hover:bg-accent/10 dark:group-hover:bg-pink-500/15 transition-colors duration-300 min-w-0">
                            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-primary/10 dark:bg-primary/20 text-primary dark:text-pink-400 group-hover:scale-110 flex items-center justify-center mb-2.5 sm:mb-3 transition-transform duration-300">
                              <exp.icon className="w-5 h-5 sm:w-6 sm:h-6" />
                            </div>
                            <CardTitle className="text-lg sm:text-xl mb-1 text-primary dark:bg-gradient-to-r dark:from-purple-400 dark:via-pink-500 dark:to-orange-400 dark:text-transparent dark:bg-clip-text break-words">
                              {exp.company}
                            </CardTitle>
                            <p className="text-sm sm:text-md font-semibold text-foreground group-hover:text-accent dark:group-hover:text-pink-300 transition-colors duration-300">
                              {exp.role}
                            </p>
                            <div className="flex flex-wrap items-center justify-center gap-1.5 mt-2.5">
                              {isCurrent && (
                                <Badge className="bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/20 text-xs">
                                  Current
                                </Badge>
                              )}
                              <Badge variant="outline" className="text-xs sm:text-sm">
                                {exp.duration}
                              </Badge>
                            </div>
                            <Badge variant="secondary" className="mt-1.5 text-xs">
                              {exp.locationType}
                            </Badge>
                          </div>
                          <div className="md:w-2/3 p-4 sm:p-6 flex items-center min-w-0">
                            <CardDescription className="text-xs sm:text-sm text-muted-foreground leading-relaxed text-left w-full break-words">
                              <ul className="list-disc pl-4 sm:pl-5 space-y-1.5">
                                {exp.description.map((point, idx) => (
                                  <li key={idx}>{point}</li>
                                ))}
                              </ul>
                            </CardDescription>
                          </div>
                        </div>
                      </Card>
                    </TiltCard3D>
                  </AnimatedWrapper>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
