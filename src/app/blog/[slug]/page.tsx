
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Heart, Eye, MessageCircle, Calendar, Send } from 'lucide-react';
import { format } from 'date-fns';
import type { BlogPost } from '@/types';
import { mockBlogPosts } from '@/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BlogCard } from '@/components/blog-card';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';

// This function is required by Next.js to determine which dynamic routes to pre-render.
export async function generateStaticParams() {
    const posts = await getPosts();
    return posts.map((post) => ({
        slug: post.slug,
    }));
}

// Helper to get all posts
async function getPosts(): Promise<BlogPost[]> {
    return mockBlogPosts;
}

async function getPost(slug: string): Promise<BlogPost | null> {
    const posts = await getPosts();
    const post = posts.find((p) => p.slug === slug);
    return post || null;
}

async function getRelatedPosts(currentPost: BlogPost): Promise<BlogPost[]> {
    const allPosts = await getPosts();
    return allPosts.filter(post => 
        post.id !== currentPost.id && 
        post.tags.some(tag => currentPost.tags.includes(tag))
    ).slice(0, 2); // Get up to 2 related posts
}


const SimpleMarkdown = ({ content }: { content: string }) => {
  if (!content) return null;
  const blocks = content.split(/(\n!\[.*?\]\(.*?\)\n|\n```(?:[a-z]+)?\n[\s\S]*?\n```\n)/g);

  return (
    <div>
      {blocks.map((block, index) => {
        if (!block) return null;

        // Handle image blocks
        if (block.startsWith('\n![')) {
            const match = block.match(/!\[(.*?)\]\((.*?)( "data-ai-hint=(.*?)")?\)/);
            if (match) {
                const [, alt, src, , hint] = match;
                return (
                    <div key={index} className="my-8">
                        <Image src={src} alt={alt} width={800} height={400} className="rounded-lg mx-auto" data-ai-hint={hint} />
                    </div>
                );
            }
        }
        
        // Handle code blocks
        if (block.startsWith('\n```')) {
          const code = block.replace(/(\n```(?:[a-z]+)?\n|\n```\n)/g, '');
          return (
            <pre key={index} className="bg-muted p-4 rounded-md my-6 overflow-x-auto">
              <code className="font-code text-sm text-foreground">{code.trim()}</code>
            </pre>
          );
        }
        
        // Handle text blocks
        return block.split('\n').map((line, lineIndex) => {
          line = line.trim();
          if (line === '') return null;
          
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
  
  const relatedPosts = await getRelatedPosts(post);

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
           <p className="text-xl text-muted-foreground mb-6">{post.excerpt}</p>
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

      <section className="mt-16 pt-12 border-t">
        <h2 className="text-3xl font-headline font-bold mb-8 text-primary">Leave a Comment</h2>
        <Card>
            <CardContent className="p-6">
                 <div className="text-center text-muted-foreground">
                    <p>Comment functionality will be added soon!</p>
                </div>
            </CardContent>
        </Card>
      </section>

      {relatedPosts.length > 0 && (
          <section className="mt-16 pt-12 border-t">
             <h2 className="text-3xl font-headline font-bold mb-8 text-primary">Related Articles</h2>
             <div className="grid md:grid-cols-2 gap-8">
                {relatedPosts.map(relatedPost => (
                    <BlogCard key={relatedPost.id} post={relatedPost} />
                ))}
             </div>
          </section>
      )}

    </div>
  );
}
