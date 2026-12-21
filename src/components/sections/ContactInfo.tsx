"use client";

import Link from 'next/link';
import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { CONTACT_INFO, SOCIAL_LINKS } from '@/lib/constants';
import { AnimatedWrapper } from '@/components/AnimatedWrapper';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TiltCard3D } from '@/components/motion/TiltCard3D';
import { useToast } from '@/hooks/use-toast';

export function ContactInfo() {
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);
  const { toast } = useToast();

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedLabel(label);
      toast({
        title: `${label} copied`,
        description: value,
      });
      setTimeout(() => setCopiedLabel((prev) => (prev === label ? null : prev)), 2000);
    } catch {
      toast({
        title: 'Copy failed',
        description: `Please copy manually: ${value}`,
        variant: 'destructive',
      });
    }
  };

  return (
    <section id="contact" className="py-12 sm:py-16 md:py-24 overflow-x-clip">
      <div className="container mx-auto px-4 sm:px-6 min-w-0">
        <AnimatedWrapper animationType="zoom-3d">
          <div className="text-center mb-10 sm:mb-14">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-primary dark:text-pink-400 mb-3">
              Let&apos;s Collaborate
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-3 text-primary dark:bg-gradient-to-r dark:from-purple-500 dark:via-pink-500 dark:to-orange-500 dark:text-transparent dark:bg-clip-text">
              Let&apos;s Scale Your Shopify Store
            </h2>
            <p className="text-md sm:text-lg text-muted-foreground text-center max-w-2xl mx-auto">
              Need a complete store build, speed boost, GA4 &amp; Shopify Web Pixel tracking, or ongoing technical support? Reach out and let&apos;s get started.
            </p>
          </div>
        </AnimatedWrapper>

        <div className="grid md:grid-cols-2 gap-5 sm:gap-8 items-stretch min-w-0">
          <AnimatedWrapper animationType="slide-right">
            <TiltCard3D maxTilt={6} scale={1.015}>
              <Card className="h-full min-w-0 overflow-hidden shadow-xl hover:shadow-2xl hover:border-primary/40 dark:hover:border-pink-500/40 transition-all duration-300 bg-card/90 backdrop-blur-sm">
                <CardHeader className="pb-3 pt-5 px-4 sm:px-6">
                  <CardTitle className="text-xl sm:text-2xl text-primary dark:bg-gradient-to-r dark:from-purple-400 dark:via-pink-500 dark:to-orange-400 dark:text-transparent dark:bg-clip-text">
                    Contact Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 sm:space-y-5 p-4 sm:p-6">
                  {CONTACT_INFO.map((item) => {
                    const canCopy = item.label === 'Phone' || item.label === 'Email';
                    const isCopied = copiedLabel === item.label;
                    return (
                      <div key={item.label} className="flex items-start justify-between gap-3 group">
                        <div className="flex items-start space-x-3 sm:space-x-4 min-w-0">
                          <div className="flex-shrink-0 w-9 h-9 rounded-full bg-primary/10 dark:bg-pink-500/15 text-primary dark:text-pink-400 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                            <item.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                          </div>
                          <div className="min-w-0">
                            <h4 className="font-semibold text-md sm:text-lg">{item.label}</h4>
                            {item.href ? (
                              <Link
                                href={item.href}
                                className="text-sm sm:text-base text-muted-foreground hover:text-primary dark:hover:text-pink-400 transition-colors duration-300 break-all"
                              >
                                {item.value}
                              </Link>
                            ) : (
                              <p className="text-sm sm:text-base text-muted-foreground break-all">{item.value}</p>
                            )}
                          </div>
                        </div>
                        {canCopy && (
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() => handleCopy(item.label, item.value)}
                            aria-label={`Copy ${item.label}`}
                            className="shrink-0 h-8 w-8 text-muted-foreground hover:text-primary dark:hover:text-pink-400"
                          >
                            {isCopied ? (
                              <Check className="h-4 w-4 text-emerald-500" />
                            ) : (
                              <Copy className="h-4 w-4" />
                            )}
                          </Button>
                        )}
                      </div>
                    );
                  })}
                </CardContent>
              </Card>
            </TiltCard3D>
          </AnimatedWrapper>

          <AnimatedWrapper animationType="slide-left">
            <TiltCard3D maxTilt={6} scale={1.015}>
              <Card className="h-full min-w-0 overflow-hidden shadow-xl hover:shadow-2xl hover:border-primary/40 dark:hover:border-pink-500/40 transition-all duration-300 bg-card/90 backdrop-blur-sm">
                <CardHeader className="pb-3 pt-5 px-4 sm:px-6">
                  <CardTitle className="text-xl sm:text-2xl text-primary dark:bg-gradient-to-r dark:from-purple-400 dark:via-pink-500 dark:to-orange-400 dark:text-transparent dark:bg-clip-text">
                    Connect With Me
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 sm:space-y-4 p-4 sm:p-6">
                  <p className="text-sm sm:text-base text-muted-foreground">
                    Message me directly for Shopify projects, tracking setups, audits, or monthly retainers:
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-0.5 pb-1">
                    {['Store Builds', 'GA4 & Pixels', 'Speed Fixes', 'Custom Features', 'Ongoing Support'].map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-medium px-2.5 py-1 rounded-full bg-primary/10 dark:bg-pink-500/15 text-primary dark:text-pink-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-col space-y-2 sm:space-y-3">
                    {SOCIAL_LINKS.map((item) => (
                      <Button
                        key={item.name}
                        variant="outline"
                        asChild
                        className="justify-start text-md sm:text-lg py-5 sm:py-6 group hover:border-primary/50 dark:hover:border-pink-500/50 transition-all duration-300"
                      >
                        <Link
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 sm:gap-3"
                        >
                          {item.icon && (
                            <item.icon className="h-5 w-5 sm:h-6 sm:w-6 text-primary dark:text-pink-400 group-hover:scale-110 transition-transform" />
                          )}
                          <span className="transition-colors group-hover:text-primary dark:group-hover:text-pink-400">
                            {item.name}
                          </span>
                        </Link>
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TiltCard3D>
          </AnimatedWrapper>
        </div>
      </div>
    </section>
  );
}
