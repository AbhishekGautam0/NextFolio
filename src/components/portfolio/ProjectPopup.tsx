import Image from 'next/image';
import Link from 'next/link';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ExternalLink, Code } from 'lucide-react';
import type { Project } from '@/lib/constants';
import { Badge } from '@/components/ui/badge';

interface ProjectPopupProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectPopup({ project, isOpen, onClose }: ProjectPopupProps) {
  if (!project) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="w-[calc(100%-1.5rem)] max-w-2xl p-0 shadow-2xl overflow-y-auto overflow-x-hidden max-h-[85vh] rounded-xl border-border/80">
        <div className="relative w-full aspect-video overflow-hidden">
          <Image
            src={project.image}
            alt={project.name}
            fill
            sizes="(max-width: 768px) 100vw, 672px"
            data-ai-hint={project.imageHint}
            className="object-cover object-top"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-background to-transparent"
          />
        </div>
        <DialogHeader className="px-6 pt-2 pb-1">
          <DialogTitle className="text-3xl font-bold text-primary dark:bg-gradient-to-r dark:from-purple-400 dark:via-pink-500 dark:to-orange-400 dark:text-transparent dark:bg-clip-text">
            {project.name}
          </DialogTitle>
        </DialogHeader>
        <div className="px-6 space-y-4 pb-2">
          <div className="flex flex-wrap gap-2">
            {project.tech.map((techItem) => (
              <Badge key={techItem} variant="outline" className="flex items-center gap-1">
                <Code className="h-3 w-3" /> {techItem}
              </Badge>
            ))}
          </div>
          <DialogDescription className="text-base text-muted-foreground leading-relaxed">
            {project.description}
          </DialogDescription>
        </div>
        <DialogFooter className="p-6 border-t bg-secondary/50 sticky bottom-0 gap-2">
          <Button variant="outline" onClick={onClose}>Close</Button>
          <Button asChild className="dark:bg-gradient-to-r dark:from-purple-600 dark:via-pink-600 dark:to-orange-500 dark:text-white dark:border-0">
            <Link href={project.liveLink} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-2 h-4 w-4" /> Live View
            </Link>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
