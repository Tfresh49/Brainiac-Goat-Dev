
'use client';

import Image from 'next/image';
import type { Project } from '@/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Github, Eye } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-primary/20 hover:shadow-lg hover:-translate-y-1">
      <CardHeader>
        <div className="aspect-video relative overflow-hidden rounded-t-lg -mt-6 -mx-6">
          <Image
            src={project.image}
            alt={project.title}
            data-ai-hint={project.imageHint}
            fill
            className="object-cover"
          />
        </div>
        <CardTitle className="pt-6 font-headline text-2xl">{project.title}</CardTitle>
        <CardDescription>{project.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="font-code">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        {project.livePreviewUrl && (
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <Eye className="mr-2 h-4 w-4" />
                View Preview
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl h-[80vh] p-0">
              <DialogHeader className="p-4 border-b">
                <DialogTitle>{project.title}</DialogTitle>
              </DialogHeader>
              <iframe
                src={project.livePreviewUrl}
                className="w-full h-full border-0"
                title={project.title}
                allow="accelerometer; ambient-light-sensor; camera; encrypted-media; geolocation; gyroscope; hid; microphone; midi; payment; usb; vr; xr-spatial-tracking"
                sandbox="allow-forms allow-modals allow-popups allow-presentation allow-same-origin allow-scripts"
              />
            </DialogContent>
          </Dialog>
        )}
        {project.githubUrl && (
            <Button variant="outline" asChild>
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-4 w-4" />
                Source
            </a>
            </Button>
        )}
      </CardFooter>
    </Card>
  );
}
