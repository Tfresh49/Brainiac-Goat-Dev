import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MusicPlayer } from '@/components/music-player';
import { HeroSlideshow } from '@/components/hero-slideshow';
import { ProjectCard } from '@/components/project-card';
import { projects, tracks, blogPosts } from '@/lib/data';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { BlogCard } from '@/components/blog-card';

export default function Home() {
  const latestProjects = projects.slice(0, 2);
  const latestTrack = tracks.length > 0 ? tracks[0] : null;
  const latestPosts = blogPosts.slice(0, 2);

  return (
    <div className="flex flex-col min-h-screen">
      <HeroSlideshow />
      <main className="container mx-auto px-4 py-8 md:py-16">
        <div className="grid gap-12 md:gap-16">
          <section id="about" className="grid md:grid-cols-2 gap-8 items-center">
            <div data-ai-hint="developer portrait">
              <Image
                src="https://placehold.co/600x600.png"
                alt="Tfresh portrait"
                width={600}
                height={600}
                className="rounded-lg object-cover aspect-square shadow-lg"
              />
            </div>
            <div className="space-y-4">
              <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">
                About Me
              </h2>
              <p className="text-lg text-muted-foreground">
                I'm Tfresh, a creative full-stack developer and music producer with a passion for building beautiful, interactive, and performant digital experiences. I thrive at the intersection of technology and art, always looking for new ways to blend code with creativity.
              </p>
              <Button asChild>
                <Link href="/contact">
                  Let's Connect <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </section>

          {projects.length > 0 && (
            <section id="projects">
              <div className="flex justify-between items-center mb-8">
                <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">
                  Latest Projects
                </h2>
                <Button variant="link" asChild>
                  <Link href="/projects">
                    View all <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                {latestProjects.map((project, index) => (
                  <ProjectCard key={index} project={project} />
                ))}
              </div>
            </section>
          )}

          {latestTrack && (
            <section id="music">
              <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-8">
                Latest Track
              </h2>
              <Card className="bg-card/80 backdrop-blur-sm">
                <CardContent className="p-6">
                  <MusicPlayer track={latestTrack} />
                </CardContent>
              </Card>
            </section>
          )}

          {blogPosts.length > 0 && (
            <section id="blog">
              <div className="flex justify-between items-center mb-8">
                <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">
                  Latest From The Blog
                </h2>
                <Button variant="link" asChild>
                  <Link href="/blog">
                    View all <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                {latestPosts.map((post) => (
                  <BlogCard key={post.id} post={post} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
