

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { HeroSlideshow } from '@/components/hero-slideshow';
import { ArrowRight, MessageSquare, Music } from 'lucide-react';
import { ProjectCard } from '@/components/project-card';
import { BlogCard } from '@/components/blog-card';
import { MusicPlayer } from '@/components/music-player';
import { collection, getDocs, orderBy, query, limit, where } from 'firebase/firestore';
import db from '@/lib/firebase-admin';
import type { Project, Track, BlogPost, Testimonial } from '@/types';
import { TestimonialFormDialog } from '@/components/testimonial-form-dialog';
import { TestimonialCard } from '@/components/testimonial-card';


async function getLatestData() {
    // If the admin SDK isn't configured, return empty arrays to avoid crashing the build.
    if (!db) {
        return { latestProjects: [], latestPosts: [], latestTrack: null, latestTestimonials: [] };
    }
    
    try {
        const projectsQuery = query(collection(db, 'projects'), limit(4));
        const blogPostsQuery = query(collection(db, 'blogPosts'), orderBy('publishedAt', 'desc'), limit(2));
        const tracksQuery = query(collection(db, 'tracks'), orderBy('uploadedAt', 'desc'), limit(1));
        const testimonialsQuery = query(collection(db, 'testimonials'), where('approved', '==', true), limit(3));


        const [projectsSnapshot, blogPostsSnapshot, tracksSnapshot, testimonialsSnapshot] = await Promise.all([
            getDocs(projectsQuery),
            getDocs(blogPostsQuery),
            getDocs(tracksQuery),
            getDocs(testimonialsQuery),
        ]);

        const latestProjects = projectsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Project));
        
        const latestPosts = blogPostsSnapshot.docs.map(doc => {
            const data = doc.data();
            const publishedAt = data.publishedAt?.toDate ? data.publishedAt.toDate().toISOString() : data.publishedAt;
            return {
                id: doc.id,
                ...data,
                publishedAt,
            } as BlogPost;
        });

        const latestTrack = tracksSnapshot.empty ? null : { id: tracksSnapshot.docs[0].id, ...tracksSnapshot.docs[0].data() } as Track;

        const latestTestimonials = testimonialsSnapshot.docs.map(doc => {
            const data = doc.data();
            // Convert timestamp to a serializable format (ISO string)
            const createdAt = data.createdAt?.toDate ? data.createdAt.toDate().toISOString() : new Date().toISOString();
            return {
                 id: doc.id,
                 ...data,
                 createdAt,
            } as Testimonial;
        });

        return { latestProjects, latestPosts, latestTrack, latestTestimonials };
    } catch(error) {
        console.error("Could not fetch latest data, likely due to missing Firebase Admin credentials:", error);
        // Return empty arrays to allow the page to render without crashing.
        return { latestProjects: [], latestPosts: [], latestTrack: null, latestTestimonials: [] };
    }
}


export default async function Home() {
  const { latestProjects, latestPosts, latestTrack, latestTestimonials } = await getLatestData();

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
              <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
                {latestProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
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
                From The Blog
              </h2>
              <Button variant="link" asChild>
                <Link href="/blog">
                  View all <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
             {latestPosts.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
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
              <div className="text-center mb-8">
                <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">
                    What People Are Saying
                </h2>
                <div className="mt-4">
                    <TestimonialFormDialog>
                        <Button>
                            <MessageSquare className="mr-2 h-4 w-4" />
                            Drop Your Testimonial
                        </Button>
                   </TestimonialFormDialog>
                </div>
              </div>
              
              {latestTestimonials.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {latestTestimonials.map((testimonial) => (
                        <TestimonialCard key={testimonial.id} testimonial={testimonial} />
                    ))}
                </div>
                ) : (
                <div className="text-center py-16 text-muted-foreground bg-card rounded-lg">
                    <p>No testimonials yet. Be the first to leave one!</p>
                </div>
              )}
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
