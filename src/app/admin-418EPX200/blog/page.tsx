
'use client';

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusCircle, Edit, Trash2, ArrowLeft } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import type { BlogPost } from "@/types";
import { format } from "date-fns";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";

type PostStatus = "published" | "draft";

export default function AdminBlogPage() {
    const [posts, setPosts] = useState<BlogPost[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const { toast } = useToast();
    const [activeTab, setActiveTab] = useState<PostStatus>("published");

    const fetchPosts = async () => {
        setIsLoading(true);
        // Mock data fetching - will eventually fetch based on status
        setPosts([]);
        setIsLoading(false);
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    const handleDelete = async (postId: string) => {
        toast({ title: "Success", description: "Blog post deleted successfully." });
        fetchPosts(); // Refresh list
    };

    const filteredPosts = posts.filter(p => activeTab === 'published' ? p.status === 'published' : p.status === 'draft');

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
                    <Button asChild>
                        <Link href="/admin-418EPX200/blog/editor">
                            <PlusCircle className="mr-2 h-4 w-4"/>
                            New Post
                        </Link>
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                 <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as PostStatus)}>
                    <TabsList>
                        <TabsTrigger value="published">Published</TabsTrigger>
                        <TabsTrigger value="draft">Drafts</TabsTrigger>
                    </TabsList>
                    <TabsContent value="published">
                        {renderPostTable('published')}
                    </TabsContent>
                    <TabsContent value="draft">
                        {renderPostTable('draft')}
                    </TabsContent>
                 </Tabs>
            </CardContent>
        </Card>
    )

    function renderPostTable(status: PostStatus) {
        const currentPosts = status === 'published' 
            ? posts.filter(p => p.status === 'published')
            : posts.filter(p => p.status !== 'published');

        if (isLoading) return <p>Loading posts...</p>;
        
        if (currentPosts.length === 0) {
            return (
                <div className="text-center py-24 text-muted-foreground border-2 border-dashed rounded-lg mt-4">
                    <p className="text-lg">No {status} posts found.</p>
                    <p className="mt-2">{status === 'draft' ? 'Create a new post to get started.' : 'Your published articles will appear here.'}</p>
                </div>
            );
        }

        return (
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Title</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Last Updated</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {currentPosts.map((post) => (
                        <TableRow key={post.id}>
                            <TableCell className="font-medium">{post.title}</TableCell>
                            <TableCell>
                                <Badge variant={post.status === 'published' ? 'default' : 'secondary'}>{post.status}</Badge>
                            </TableCell>
                            <TableCell>{format(new Date(post.publishedAt), 'PP')}</TableCell>
                            <TableCell className="text-right">
                                <Button variant="ghost" size="icon" asChild>
                                    <Link href={`/admin-418EPX200/blog/editor?id=${post.id}`}><Edit className="h-4 w-4"/></Link>
                                </Button>
                                 <AlertDialog>
                                    <AlertDialogTrigger asChild>
                                        <Button variant="ghost" size="icon" className="text-destructive"><Trash2 className="h-4 w-4"/></Button>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                        <AlertDialogHeader>
                                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                        <AlertDialogDescription>
                                            This action cannot be undone. This will permanently delete this blog post.
                                        </AlertDialogDescription>
                                        </AlertDialogHeader>
                                        <AlertDialogFooter>
                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                        <AlertDialogAction onClick={() => handleDelete(post.id)}>Delete</AlertDialogAction>
                                        </AlertDialogFooter>
                                    </AlertDialogContent>
                                </AlertDialog>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        );
    }
}
