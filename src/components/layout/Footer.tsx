import Link from 'next/link';
import { ArrowUp } from 'lucide-react';
import { NAV_ITEMS, SOCIAL_LINKS } from '@/lib/constants';
import { Button } from '@/components/ui/button';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-border/70 bg-secondary/70 dark:bg-secondary/30 backdrop-blur-md py-8 sm:py-12 overflow-x-clip">
      <div className="container mx-auto px-4 sm:px-6 min-w-0">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-border/60">
          <div className="text-center md:text-left">
            <Link
              href="/#home"
              className="text-2xl font-bold tracking-tight text-primary dark:bg-gradient-to-r dark:from-purple-500 dark:via-pink-500 dark:to-orange-500 dark:text-transparent dark:bg-clip-text"
            >
              Abhishek G.
            </Link>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              End-to-End Shopify Developer • Liquid • Speed • GA4 &amp; Web Pixels
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-4 sm:gap-5 text-sm">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-muted-foreground hover:text-primary dark:hover:text-pink-400 transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {SOCIAL_LINKS.map((item) => (
              <Button
                key={item.name}
                variant="outline"
                size="icon"
                asChild
                className="rounded-full hover:border-primary/50 dark:hover:border-pink-500/50 hover:-translate-y-0.5 transition-all"
              >
                <Link href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.icon && <item.icon className="h-4 w-4" />}
                  <span className="sr-only">{item.name}</span>
                </Link>
              </Button>
            ))}
            <Button
              variant="ghost"
              size="icon"
              asChild
              className="rounded-full border border-border/60 hover:border-primary/50 dark:hover:border-pink-500/50 hover:-translate-y-0.5 transition-all"
            >
              <Link href="/#home" aria-label="Back to top">
                <ArrowUp className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="pt-6 text-center text-xs sm:text-sm text-muted-foreground">
          &copy; {currentYear} Abhishek Gautam. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
