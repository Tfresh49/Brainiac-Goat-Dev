
'use client';

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { PlusCircle, Edit, Trash2, ArrowLeft } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { collection, addDoc, getDocs, deleteDoc, doc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { BlogPost } from "@/types";
import { format } from "date-fns";
import { uploadImage } from "@/lib/imgbb";
import Link from "next/link";

export default function AdminBlogPage() {
    const [posts, setPosts] = useState<BlogPost[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [open, setOpen] = useState(false);
    const { toast } = useToast();

    // Form state
    const [title, setTitle] = useState('');
    const [excerpt, setExcerpt] = useState('');
    const [content, setContent] = useState('');
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [tags, setTags] = useState('');
    const [editingPost, setEditingPost] = useState<BlogPost | null>(null);

    const fetchPosts = async () => {
        setIsLoading(true);
        try {
            const querySnapshot = await getDocs(collection(db(), "blogPosts"));
            const postsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as BlogPost));
            setPosts(postsData);
        } catch (error) {
            console.error("Error fetching posts: ", error);
            toast({ title: "Error", description: "Failed to fetch blog posts.", variant: 'destructive' });
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    const resetForm = () => {
        setTitle('');
        setExcerpt('');
        setContent('');
        setTags('');
        setImageFile(null);
        setEditingPost(null);
    };

    const handleEditClick = (post: BlogPost) => {
        setEditingPost(post);
        setTitle(post.title);
        setExcerpt(post.excerpt);
        setContent(post.content);
        setTags(post.tags.join(', '));
        setOpen(true);
    }
    
    const handleDelete = async (postId: string) => {
        if (!confirm("Are you sure you want to delete this post?")) return;
        try {
            await deleteDoc(doc(db(), "blogPosts", postId));
            toast({ title: "Success", description: "Blog post deleted successfully." });
            fetchPosts(); // Refresh list
        } catch (error) {
            console.error("Error deleting post: ", error);
            toast({ title: "Error", description: "Failed to delete blog post.", variant: 'destructive' });
        }
    };
    
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !content || !excerpt) {
            toast({ title: "Validation Error", description: "Please fill in all required fields.", variant: 'destructive'});
            return;
        }
        
        setIsSubmitting(true);
        
        try {
            let imageUrl = editingPost?.image || '';
            if (imageFile) {
                const uploadedImageUrl = await uploadImage(imageFile);
                if(uploadedImageUrl) {
                    imageUrl = uploadedImageUrl;
                } else {
                     throw new Error("Image upload failed.");
                }
            }

            const postData = {
                title,
                excerpt,
                content,
                image: imageUrl,
                imageHint: 'blog post image', // You can customize this
                tags: tags.split(',').map(tag => tag.trim()),
                publishedAt: editingPost ? editingPost.publishedAt : new Date().toISOString(),
                // Default stats
                stats: editingPost ? editingPost.stats : { likes: 0, views: 0, comments: 0 },
                allowComments: true,
                slug: title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, ''),
            };

            if (editingPost) {
                // Update existing post
                const postRef = doc(db(), "blogPosts", editingPost.id);
                await updateDoc(postRef, postData);
                toast({ title: "Success", description: "Post updated successfully." });
            } else {
                // Add new post
                await addDoc(collection(db(), "blogPosts"), postData);
                toast({ title: "Success", description: "New post created successfully." });
            }
            
            fetchPosts();
            setOpen(false);
            resetForm();

        } catch (error) {
            console.error("Error saving post: ", error);
            toast({ title: "Error", description: `Failed to save post. ${error.message}`, variant: 'destructive'});
        } finally {
            setIsSubmitting(false);
        }
    };


    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Blog Posts</CardTitle>
                    <CardDescription>Create and manage your blog articles.</CardDescription>
                </div>
                 <div className="flex items-center gap-4">
                    <Button variant="outline" asChild>
                        <Link href="/admin-418EPX200">
                            <ArrowLeft className="mr-2 h-4 w-4"/>
                            Back to Dashboard
                        </Link>
                    </Button>
                    <Dialog open={open} onOpenChange={(isOpen) => { setOpen(isOpen); if (!isOpen) resetForm(); }}>
                        <DialogTrigger asChild>
                            <Button>
                                <PlusCircle className="mr-2 h-4 w-4"/>
                                New Post
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[625px]">
                            <form onSubmit={handleSubmit}>
                                <DialogHeader>
                                    <DialogTitle>{editingPost ? 'Edit Blog Post' : 'Create New Blog Post'}</DialogTitle>
                                    <DialogDescription>
                                        Fill out the details for your blog post.
                                    </DialogDescription>
                                </DialogHeader>
                                <div className="grid gap-4 py-4">
                                    <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="title" className="text-right">Title</Label>
                                        <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} className="col-span-3" />
                                    </div>
                                    <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="excerpt" className="text-right">Excerpt</Label>
                                        <Textarea id="excerpt" value={excerpt} onChange={(e) => setExcerpt(e.target.value)} className="col-span-3" />
                                    </div>
                                     <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="content" className="text-right">Content</Label>
                                        <Textarea id="content" value={content} onChange={(e) => setContent(e.target.value)} className="col-span-3" rows={8}/>
                                    </div>
                                    <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="tags" className="text-right">Tags</Label>
                                        <Input id="tags" placeholder="react, nextjs, music" value={tags} onChange={(e) => setTags(e.target.value)} className="col-span-3" />
                                    </div>
                                     <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="image" className="text-right">Image</Label>
                                        <Input id="image" type="file" onChange={(e) => setImageFile(e.target.files ? e.target.files[0] : null)} className="col-span-3" />
                                    </div>
                                    {editingPost?.image && <div className="text-right col-span-4 text-sm text-muted-foreground">Current image will be kept if no new one is uploaded.</div>}
                                </div>
                                <DialogFooter>
                                    <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                                    <Button type="submit" disabled={isSubmitting}>
                                        {isSubmitting ? 'Saving...' : editingPost ? 'Update Post' : 'Create Post'}
                                    </Button>
                                </DialogFooter>
                            </form>
                        </DialogContent>
                    </Dialog>
                </div>
            </CardHeader>
            <CardContent>
                 {isLoading ? <p>Loading posts...</p> : posts.length > 0 ? (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Title</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Created At</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {posts.map((post) => (
                                <TableRow key={post.id}>
                                    <TableCell className="font-medium">{post.title}</TableCell>
                                    <TableCell>Published</TableCell>
                                    <TableCell>{format(new Date(post.publishedAt), 'PP')}</TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="icon" onClick={() => handleEditClick(post)}><Edit className="h-4 w-4"/></Button>
                                        <Button variant="ghost" size="icon" className="text-destructive" onClick={() => handleDelete(post.id)}><Trash2 className="h-4 w-4"/></Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                 ) : (
                     <div className="text-center py-24 text-muted-foreground border-2 border-dashed rounded-lg">
                        <p className="text-lg">You haven't written any blog posts yet.</p>
                        <p className="mt-2">Click "New Post" to share your thoughts.</p>
                    </div>
                 )}
            </CardContent>
        </Card>
    )
}
