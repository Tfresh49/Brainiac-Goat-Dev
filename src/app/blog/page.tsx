
import { BlogCard } from '@/components/blog-card';
import type { BlogPost } from '@/types';
import { mockBlogPosts } from '@/lib/mock-data';

async function getBlogPosts(): Promise<BlogPost[]> {
    // In the future, this will fetch from a database.
    return mockBlogPosts;
}

export default async function BlogPage() {
  const blogPosts = await getBlogPosts();

  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <header className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-6xl font-bold text-primary">
          From My Desk
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Thoughts on code, creativity, music, and everything in between.
          A glimpse into my world.
        </p>
      </header>
      <main>
        {blogPosts.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {blogPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 text-muted-foreground bg-card rounded-lg">
            <p className="text-lg">There are no blog posts to show right now.</p>
            <p>I'm currently writing, so be sure to check back for new articles!</p>
          </div>
        )}
      </main>
    </div>
  );
}
