"use client";

import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Eye, ArrowUpRight } from 'lucide-react';
import type { Project } from '@/lib/constants';
import { Badge } from '@/components/ui/badge';
import { TiltCard3D } from '@/components/motion/TiltCard3D';

interface PortfolioCardProps {
  project: Project;
  onViewProject: (project: Project) => void;
}

export function PortfolioCard({ project, onViewProject }: PortfolioCardProps) {
  return (
    <TiltCard3D maxTilt={7} scale={1.02}>
      <Card className="overflow-hidden shadow-lg hover:shadow-2xl hover:border-primary/40 dark:hover:border-pink-500/40 transition-all duration-300 flex flex-col h-full group bg-card/90 backdrop-blur-sm">
        <CardHeader className="p-0">
          <div className="relative w-full aspect-video overflow-hidden">
            <Image
              src={project.image}
              alt={project.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              data-ai-hint={project.imageHint}
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-110"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-background/80 backdrop-blur-md border border-border/60 text-xs font-medium text-foreground opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
              Preview <ArrowUpRight className="w-3 h-3" />
            </span>
          </div>
        </CardHeader>
        <CardContent className="p-6 flex-grow" style={{ transform: 'translateZ(20px)' }}>
          <CardTitle className="text-2xl mb-2 text-primary dark:bg-gradient-to-r dark:from-purple-400 dark:via-pink-500 dark:to-orange-400 dark:text-transparent dark:bg-clip-text">
            {project.name}
          </CardTitle>
          <div className="flex flex-wrap gap-2 mb-3">
            {project.tech.map((techItem) => (
              <Badge key={techItem} variant="secondary" className="font-medium">
                {techItem}
              </Badge>
            ))}
          </div>
          <CardDescription className="text-muted-foreground line-clamp-3 leading-relaxed">
            {project.description}
          </CardDescription>
        </CardContent>
        <CardFooter className="p-6 border-t border-border/70">
          <Button
            onClick={() => onViewProject(project)}
            className="w-full shadow-md hover:shadow-lg transition-all duration-300 dark:bg-gradient-to-r dark:from-purple-600/90 dark:via-pink-600/90 dark:to-orange-500/90 dark:hover:from-purple-600 dark:hover:via-pink-600 dark:hover:to-orange-500 dark:text-white dark:border-0"
          >
            <Eye className="mr-2 h-4 w-4" /> View Details
          </Button>
        </CardFooter>
      </Card>
    </TiltCard3D>
  );
}
