

import { BlogCard } from '@/components/blog-card';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import db from '@/lib/firebase-admin';
import type { BlogPost } from '@/types';

async function getBlogPosts(): Promise<BlogPost[]> {
    // If the admin SDK isn't configured, return an empty array to avoid crashing.
    if (!db) {
        return [];
    }
    try {
        const postsCol = query(collection(db, 'blogPosts'), orderBy('publishedAt', 'desc'));
        const postSnapshot = await getDocs(postsCol);
        return postSnapshot.docs.map(doc => {
            const data = doc.data();
            // Convert Firestore Timestamp to Date, then to ISO string for serialization
            const publishedAt = data.publishedAt.toDate ? data.publishedAt.toDate().toISOString() : data.publishedAt;
            return {
                id: doc.id,
                ...data,
                publishedAt,
            } as BlogPost;
        });
    } catch (error) {
        console.error("Could not fetch blog posts, likely due to missing Firebase Admin credentials:", error);
        return [];
    }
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
