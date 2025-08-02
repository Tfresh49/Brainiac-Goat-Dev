

import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Heart, Eye, MessageCircle, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import { collection, getDocs, query, where, limit, getDoc, doc } from 'firebase/firestore';
import db from '@/lib/firebase-admin';
import type { BlogPost } from '@/types';

// This function is required by Next.js to determine which dynamic routes to pre-render.
export async function generateStaticParams() {
  // If the admin SDK isn't configured, return an empty array to avoid crashing.
  if (!db) {
    return [];
  }
  try {
    const postsCol = collection(db, 'blogPosts');
    const postSnapshot = await getDocs(postsCol);
    const posts = postSnapshot.docs.map(doc => doc.data());
    return posts.map((post) => ({
      slug: post.slug,
    }));
  } catch(error) {
    console.error("Failed to generate static params for blog posts, likely due to missing Firebase Admin credentials:", error);
    return [];
  }
}

async function getPost(slug: string): Promise<BlogPost | null> {
    // If the admin SDK isn't configured, return null to avoid crashing.
    if (!db) {
        return null;
    }
    try {
        const q = query(collection(db, "blogPosts"), where("slug", "==", slug), limit(1));
        const querySnapshot = await getDocs(q);

        if (querySnapshot.empty) {
            return null;
        }

        const postDoc = querySnapshot.docs[0];
        const postData = postDoc.data();
        
        // Ensure publishedAt is a serializable format (string)
        const publishedAt = postData.publishedAt.toDate ? postData.publishedAt.toDate().toISOString() : postData.publishedAt;

        return {
            id: postDoc.id,
            ...postData,
            publishedAt: new Date(publishedAt)
        } as BlogPost;
    } catch (error) {
        console.error(`Error fetching post with slug ${slug}:`, error);
        return null;
    }
}


// Helper component to render simple markdown-like content
const SimpleMarkdown = ({ content }: { content: string }) => {
  if (!content) return null;
  // This regex handles code blocks with optional language specifiers
  const blocks = content.trim().split(/(\n```(?:[a-z]+)?\n[\s\S]*?\n```\n)/g);

  return (
    <div>
      {blocks.map((block, index) => {
        if (!block) return null;
        if (block.startsWith('\n```')) {
          const code = block.replace(/(\n```(?:[a-z]+)?\n|\n```\n)/g, '');
          return (
            <pre key={index} className="bg-muted/50 p-4 rounded-md my-6 overflow-x-auto">
              <code className="font-code text-sm text-foreground">{code.trim()}</code>
            </pre>
          );
        }

        return block.split('\n').map((line, lineIndex) => {
          line = line.trim();
          if (line === '') return null; // Skip empty lines between paragraphs
          
          if (line.startsWith('### ')) {
            return <h3 key={`${index}-${lineIndex}`} className="text-2xl font-bold font-headline mt-6 mb-3">{line.substring(4)}</h3>;
          }
          if (line.startsWith('## ')) {
            return <h2 key={`${index}-${lineIndex}`} className="text-3xl font-bold font-headline mt-8 mb-4 text-primary">{line.substring(3)}</h2>;
          }
           if (line.startsWith('# ')) {
            return <h1 key={`${index}-${lineIndex}`} className="text-4xl font-bold font-headline mt-10 mb-5 text-primary">{line.substring(2)}</h1>;
          }
          if (line.startsWith('- ')) {
            return <li key={`${index}-${lineIndex}`} className="my-2 text-lg leading-relaxed text-muted-foreground ml-6 list-disc">{line.substring(2)}</li>
          }
           if (/^\d+\.\s/.test(line)) {
            return <li key={`${index}-${lineIndex}`} className="my-2 text-lg leading-relaxed text-muted-foreground ml-6 list-decimal">{line.replace(/^\d+\.\s/, '')}</li>
          }
          return <p key={`${index}-${lineIndex}`} className="my-4 text-lg leading-relaxed text-muted-foreground">{line}</p>;
        });
      })}
    </div>
  );
};


export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-16 max-w-4xl">
      <article>
        <header className="mb-12">
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="font-code">
                {tag}
              </Badge>
            ))}
          </div>
          <h1 className="font-headline text-4xl md:text-6xl font-bold text-primary mb-4">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-muted-foreground">
             <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                <time dateTime={new Date(post.publishedAt).toISOString()}>
                    {format(new Date(post.publishedAt), 'MMMM d, yyyy')}
                </time>
             </div>
             <div className="flex items-center gap-6">
                <span className="flex items-center gap-1.5">
                    <Heart className="h-5 w-5" />
                    {post.stats.likes}
                </span>
                <span className="flex items-center gap-1.5">
                    <Eye className="h-5 w-5" />
                    {post.stats.views}
                </span>
                <span className="flex items-center gap-1.5">
                    <MessageCircle className="h-5 w-5" />
                    {post.stats.comments}
                </span>
             </div>
          </div>
        </header>

        {post.image && (
          <div className="aspect-video relative overflow-hidden rounded-lg mb-12">
            <Image
              src={post.image}
              alt={post.title}
              data-ai-hint={post.imageHint}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}
        
        <div className="prose dark:prose-invert prose-lg max-w-none">
            <SimpleMarkdown content={post.content} />
        </div>

      </article>
    </div>
  );
}
