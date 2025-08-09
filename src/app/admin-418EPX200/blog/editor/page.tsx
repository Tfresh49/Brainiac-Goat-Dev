
'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import type { BlogPost } from '@/types';
import { uploadImage } from '@/lib/imgbb';
import { MarkdownEditor } from '@/components/markdown-editor';
import { X, Save, FileText, Image as ImageIcon } from 'lucide-react';
import { Switch } from '@/components/ui/switch';

export default function BlogEditorPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const postId = searchParams.get('id');

  const [post, setPost] = useState<Partial<BlogPost>>({
    title: '',
    content: '',
    excerpt: '',
    tags: [],
    status: 'draft',
    allowComments: true,
  });
  const [tagInput, setTagInput] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (postId) {
      // In a real app, fetch post data from a database
      console.log('Fetching post with ID:', postId);
      // For now, let's check local storage for a draft
      const savedDraft = localStorage.getItem(`draft-post-${postId}`);
      if (savedDraft) {
        setPost(JSON.parse(savedDraft));
      }
      // setPost(fetchedPost);
    } else {
        // Check for a new post draft
        const savedDraft = localStorage.getItem('new-post-draft');
        if (savedDraft) {
            setPost(JSON.parse(savedDraft));
        }
    }
  }, [postId]);

  useEffect(() => {
      // Auto-save to local storage
      const draftKey = postId ? `draft-post-${postId}` : 'new-post-draft';
      const timeoutId = setTimeout(() => {
          localStorage.setItem(draftKey, JSON.stringify(post));
          toast({ title: "Draft Saved", description: "Your changes have been saved locally."});
      }, 2000); // Save after 2 seconds of inactivity

      return () => clearTimeout(timeoutId);

  }, [post, postId, toast]);


  const handleSave = async (status: 'draft' | 'published') => {
    if (!post.title) {
        toast({ title: "Title is required", description: "Please provide a title for your post.", variant: "destructive" });
        return;
    }
    
    setIsSubmitting(true);
    
    // Mock submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const finalPost = { ...post, status };
    console.log("Saving post:", finalPost);

    // Clean up local storage after successful save
    const draftKey = postId ? `draft-post-${postId}` : 'new-post-draft';
    localStorage.removeItem(draftKey);

    toast({ title: "Success", description: `Post saved as ${status}.` });
    setIsSubmitting(false);

    if (status === 'published') {
        router.push('/admin-418EPX200/blog');
    } else {
        // If it's a new draft, we need to redirect to an edit url
        if (!postId) {
            const newId = new Date().getTime().toString(); // mock id
            router.replace(`/admin-418EPX200/blog/editor?id=${newId}`);
        }
    }
  };

  return (
    <div className="flex flex-col h-screen bg-background text-foreground">
      <header className="flex items-center justify-between p-4 border-b shrink-0">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => router.push('/admin-418EPX200/blog')}>
            <X className="h-5 w-5" />
          </Button>
          <div>
            <Input
              placeholder="Post Title"
              className="text-lg font-headline border-0 shadow-none focus-visible:ring-0 p-0 h-auto"
              value={post.title}
              onChange={(e) => setPost({ ...post, title: e.target.value })}
            />
             <div className="text-xs text-muted-foreground capitalize">{post.status}</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
            <Button variant="outline" onClick={() => handleSave('draft')} disabled={isSubmitting}>
              <FileText className="mr-2 h-4 w-4"/>
              Save Draft
            </Button>
            <Button onClick={() => handleSave('published')} disabled={isSubmitting}>
               <Save className="mr-2 h-4 w-4"/>
               {isSubmitting ? 'Publishing...' : 'Publish'}
            </Button>
        </div>
      </header>

      <div className="flex-grow flex min-h-0">
        <main className="flex-grow flex flex-col p-6">
           <MarkdownEditor value={post.content || ''} onChange={(c) => setPost({...post, content: c})} />
        </main>
        <aside className="w-80 border-l p-6 space-y-6 shrink-0 overflow-y-auto">
            <div>
              <Label className="text-lg font-semibold">Settings</Label>
            </div>
            <div className="space-y-2">
                <Label htmlFor="excerpt">Excerpt</Label>
                <Input 
                    id="excerpt" 
                    placeholder="A short summary for previews"
                    value={post.excerpt}
                    onChange={(e) => setPost({...post, excerpt: e.target.value})}
                />
            </div>
            <div className="space-y-2">
                <Label htmlFor="tags">Tags</Label>
                <Input 
                    id="tags" 
                    placeholder="react, nextjs, music"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ',') {
                            e.preventDefault();
                            if (tagInput.trim()) {
                                const newTags = [...new Set([...(post.tags || []), tagInput.trim()])];
                                setPost({...post, tags: newTags});
                                setTagInput('');
                            }
                        }
                    }}
                />
                 <div className="flex flex-wrap gap-2 mt-2">
                    {post.tags?.map(tag => (
                        <div key={tag} className="flex items-center gap-1 bg-muted px-2 py-1 rounded text-sm">
                            {tag}
                            <button onClick={() => setPost({...post, tags: post.tags?.filter(t => t !== tag)})}>
                                <X className="h-3 w-3" />
                            </button>
                        </div>
                    ))}
                </div>
            </div>
             <div className="space-y-2">
                <Label htmlFor="image">Cover Image</Label>
                <div className="flex items-center gap-2 p-2 border rounded-md">
                     <ImageIcon className="h-8 w-8 text-muted-foreground" />
                     <div className="flex-grow text-sm text-muted-foreground">
                        {imageFile ? imageFile.name : 'Click to upload'}
                     </div>
                     <Button size="sm" variant="outline" asChild>
                        <label htmlFor="image-upload">Browse</label>
                     </Button>
                </div>
                <Input id="image-upload" type="file" className="hidden" onChange={(e) => setImageFile(e.target.files ? e.target.files[0] : null)} />
            </div>
            <div className="flex items-center justify-between p-3 border rounded-md">
                <Label htmlFor="allowComments">Allow Comments</Label>
                <Switch 
                    id="allowComments"
                    checked={post.allowComments}
                    onCheckedChange={(checked) => setPost({...post, allowComments: checked})}
                />
            </div>
        </aside>
      </div>
    </div>
  );
}
