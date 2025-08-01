import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { HeroSlideshow } from '@/components/hero-slideshow';
import { projects, tracks, blogPosts } from '@/lib/data';
import { ArrowRight, MessageSquare, Music } from 'lucide-react';
import { ProjectCard } from '@/components/project-card';
import { BlogCard } from '@/components/blog-card';
import { MusicPlayer } from '@/components/music-player';


export default function Home() {
  const latestProjects = projects.slice(0, 4);
  const latestPosts = blogPosts.slice(0, 4);
  const latestTrack = tracks.length > 0 ? tracks[0] : null;

  return (
    <div className="flex flex-col min-h-screen">
      <HeroSlideshow />
      <main className="container mx-auto px-4 py-8 md:py-16">
        <div className="grid gap-12 md:gap-24">
         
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
            {latestProjects.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {latestProjects.map((project, index) => (
                  <ProjectCard key={index} project={project} />
                ))}
              </div>
            ) : (
               <div className="text-center py-16 text-muted-foreground bg-card rounded-lg">
                  <p>No projects yet. Stay tuned!</p>
               </div>
            )}
          </section>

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
             {latestPosts.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {latestPosts.map((post) => (
                    <BlogCard key={post.id} post={post} />
                    ))}
                </div>
             ) : (
                <div className="text-center py-16 text-muted-foreground bg-card rounded-lg">
                    <p>The blog is quiet for now. Check back soon!</p>
                </div>
             )}
          </section>

          <section id="music">
             <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-8">
                Latest Track
              </h2>
             {latestTrack ? (
                <Card className="bg-card/80 backdrop-blur-sm">
                    <CardContent className="p-6">
                    <MusicPlayer track={latestTrack} />
                    </CardContent>
                </Card>
             ) : (
                <div className="text-center py-16 text-muted-foreground bg-card rounded-lg flex flex-col items-center gap-4">
                    <Music className="w-12 h-12 text-primary" />
                    <p>No new tracks at the moment. Cooking up some heat in the studio!</p>
                </div>
             )}
          </section>

          <section id="testimonials">
              <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-8 text-center">
                What People Are Saying
              </h2>
              <div className="text-center py-16 text-muted-foreground bg-card rounded-lg">
                <p>No testimonials yet. Be the first to leave one!</p>
                 <Button className="mt-4">
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Drop Your Testimonial
                </Button>
              </div>
          </section>

        </div>
      </main>
      <footer className="bg-card/50 mt-16">
          <div className="container mx-auto px-4 py-6 text-center text-muted-foreground">
             <p>&copy; {new Date().getFullYear()} - Made with fire by Testimony Fresh aka Brainiac-Goat-Dev</p>
          </div>
      </footer>
    </div>
  );
}
