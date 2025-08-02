
import Image from 'next/image';
import Link from 'next/link';
import type { BlogPost } from '@/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight, Heart, Eye, MessageCircle } from 'lucide-react';
import { format } from 'date-fns';

interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  // Ensure post and publishedAt are valid before formatting
  const publishedDate = post.publishedAt ? new Date(post.publishedAt) : null;

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-primary/20 hover:shadow-lg hover:-translate-y-1 group">
      <Link href={`/blog/${post.slug}`} className="block">
        <div className="aspect-video relative overflow-hidden">
          <Image
            src={post.image || "https://placehold.co/600x400.png"}
            alt={post.title}
            data-ai-hint={post.imageHint}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      </Link>
      <CardHeader>
        {publishedDate && (
          <p className="text-sm text-muted-foreground">
            {format(publishedDate, 'MMMM d, yyyy')}
          </p>
        )}
        <CardTitle className="font-headline text-2xl">
          <Link href={`/blog/${post.slug}`} className="hover:text-primary transition-colors">
            {post.title}
          </Link>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-muted-foreground mb-4">{post.excerpt}</p>
        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="font-code">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex justify-between items-center">
        <div className="flex items-center gap-4 text-muted-foreground text-sm">
            <span className="flex items-center gap-1.5">
                <Heart className="h-4 w-4" />
                {post.stats.likes}
            </span>
            <span className="flex items-center gap-1.5">
                <Eye className="h-4 w-4" />
                {post.stats.views}
            </span>
            <span className="flex items-center gap-1.5">
                <MessageCircle className="h-4 w-4" />
                {post.stats.comments}
            </span>
        </div>
        <Button variant="link" asChild>
          <Link href={`/blog/${post.slug}`}>
            Read More <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
