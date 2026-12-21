"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { NAV_ITEMS } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { ThemeToggleButton } from './ThemeToggleButton';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    const sectionIds = NAV_ITEMS.map((item) => item.href.replace('/#', ''));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        isScrolled
          ? 'bg-background/85 backdrop-blur-lg shadow-md border-b border-border/50'
          : 'bg-transparent'
      )}
    >
      <div className="container mx-auto flex h-16 md:h-20 items-center justify-between px-4 md:px-6 min-w-0">
        <Link href="/#home" className="flex items-center gap-2 group" onClick={() => setIsOpen(false)}>
          <span className="text-2xl font-bold tracking-tight text-primary dark:bg-gradient-to-r dark:from-purple-500 dark:via-pink-500 dark:to-orange-500 dark:text-transparent dark:bg-clip-text transition-transform duration-300 group-hover:scale-[1.03]">
            Abhishek G.
          </span>
        </Link>

        {/* Desktop Navigation with animated scroll-spy pill */}
        <nav className="hidden md:flex items-center gap-1 rounded-full bg-card/60 dark:bg-card/45 backdrop-blur-md border border-border/60 px-1.5 py-1 shadow-sm">
          {NAV_ITEMS.map((item) => {
            const id = item.href.replace('/#', '');
            const isActive = activeSection === id;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'relative px-3.5 py-1.5 text-sm font-medium rounded-full transition-colors duration-200',
                  isActive
                    ? 'text-primary dark:text-white'
                    : 'text-foreground/75 hover:text-primary dark:hover:text-pink-400'
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-primary/15 dark:bg-gradient-to-r dark:from-purple-600/75 dark:via-pink-600/75 dark:to-orange-500/75 -z-10"
                  />
                )}
                {item.name}
              </Link>
            );
          })}
          <ThemeToggleButton className="ml-1" />
        </nav>

        {/* Mobile Navigation */}
        <div className="md:hidden flex items-center gap-2">
          <ThemeToggleButton />
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="hover:text-accent">
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[85vw] max-w-xs bg-background p-6">
              <SheetHeader>
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col space-y-2 mt-6">
                <Link href="/#home" className="flex items-center gap-2 mb-6" onClick={() => setIsOpen(false)}>
                  <span className="text-xl font-bold text-primary dark:bg-gradient-to-r dark:from-purple-500 dark:via-pink-500 dark:to-orange-500 dark:text-transparent dark:bg-clip-text">
                    Abhishek G.
                  </span>
                </Link>
                {NAV_ITEMS.map((item) => {
                  const id = item.href.replace('/#', '');
                  const isActive = activeSection === id;
                  return (
                    <Button
                      key={item.name}
                      variant="ghost"
                      asChild
                      className={cn(
                        'justify-start text-lg py-3 hover:text-accent',
                        isActive
                          ? 'text-primary font-semibold bg-primary/10 dark:text-pink-400 dark:bg-pink-500/15'
                          : 'text-foreground/80'
                      )}
                      onClick={() => setIsOpen(false)}
                    >
                      <Link href={item.href}>{item.name}</Link>
                    </Button>
                  );
                })}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
