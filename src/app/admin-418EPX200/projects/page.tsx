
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
import type { Project } from "@/types";
import { uploadImage } from "@/lib/imgbb";
import Link from "next/link";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { mockProjects } from "@/lib/mock-data";

export default function AdminProjectsPage() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [open, setOpen] = useState(false);
    const { toast } = useToast();

    // Form state
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [liveUrl, setLiveUrl] = useState('');
    const [githubUrl, setGithubUrl] = useState('');
    const [tags, setTags] = useState('');
    const [price, setPrice] = useState('');
    const [editingProject, setEditingProject] = useState<Project | null>(null);


    const fetchProjects = async () => {
        setIsLoading(true);
        // Mock data fetching
        setProjects(mockProjects);
        setIsLoading(false);
    };

    useEffect(() => {
        fetchProjects();
    }, []);

    const resetForm = () => {
        setTitle('');
        setDescription('');
        setLiveUrl('');
        setGithubUrl('');
        setTags('');
        setPrice('');
        setImageFile(null);
        setEditingProject(null);
    };

    const handleEditClick = (project: Project) => {
        setEditingProject(project);
        setTitle(project.title);
        setDescription(project.description);
        setLiveUrl(project.livePreviewUrl);
        setGithubUrl(project.githubUrl);
        setTags(project.tags.join(', '));
        setPrice(project.price ? String(project.price) : '');
        setOpen(true);
    }
    
    const handleDelete = async (projectId: string) => {
        // Mock deletion
        setProjects(prev => prev.filter(p => p.id !== projectId));
        toast({ title: "Success", description: "Project deleted successfully." });
    };
    
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !description) {
            toast({ title: "Validation Error", description: "Please fill in all required fields.", variant: 'destructive'});
            return;
        }
        
        setIsSubmitting(true);
        
        let imageUrl = editingProject?.image || "https://placehold.co/600x400.png";
        if (imageFile) {
            const uploadedUrl = await uploadImage(imageFile);
            if (uploadedUrl) {
                imageUrl = uploadedUrl;
            } else {
                 toast({ title: "Upload Error", description: "Failed to upload image. Using placeholder.", variant: 'destructive'});
            }
        }
        
        const projectData: Project = {
            id: editingProject ? editingProject.id : new Date().toISOString(),
            title,
            description,
            livePreviewUrl: liveUrl,
            githubUrl,
            tags: tags.split(',').map(tag => tag.trim()),
            price: price ? parseFloat(price) : undefined,
            image: imageUrl,
            imageHint: 'project screenshot',
            stats: editingProject?.stats || { likes: 0, views: 0, comments: 0 },
            createdAt: editingProject?.createdAt || new Date().toISOString(),
        };

        if (editingProject) {
            // Mock update
            setProjects(prev => prev.map(p => p.id === editingProject.id ? projectData : p));
            toast({ title: "Success", description: "Project updated successfully." });
        } else {
            // Mock creation
            setProjects(prev => [projectData, ...prev]);
            toast({ title: "Success", description: "Project created successfully." });
        }
        
        fetchProjects();
        setOpen(false);
        resetForm();
        setIsSubmitting(false);
    };

    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Projects</CardTitle>
                    <CardDescription>Manage your creative and development projects.</CardDescription>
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
                                Add Project
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[625px]">
                            <form onSubmit={handleSubmit}>
                                <DialogHeader>
                                <DialogTitle>{editingProject ? 'Edit Project' : 'Add New Project'}</DialogTitle>
                                <DialogDescription>
                                   Provide the details for your new project.
                                </DialogDescription>
                                </DialogHeader>
                                <div className="grid gap-4 py-4">
                                    <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="title" className="text-right">Title</Label>
                                        <Input id="title" value={title} onChange={e => setTitle(e.target.value)} className="col-span-3" />
                                    </div>
                                    <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="description" className="text-right">Description</Label>
                                        <Textarea id="description" value={description} onChange={e => setDescription(e.target.value)} className="col-span-3" />
                                    </div>
                                    <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="tags" className="text-right">Tags</Label>
                                        <Input id="tags" placeholder="react, nextjs, firebase" value={tags} onChange={e => setTags(e.target.value)} className="col-span-3" />
                                    </div>
                                     <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="image" className="text-right">Image</Label>
                                        <Input id="image" type="file" onChange={e => setImageFile(e.target.files ? e.target.files[0] : null)} className="col-span-3" />
                                    </div>
                                    {editingProject?.image && <div className="text-right col-span-4 text-sm text-muted-foreground">Current image will be kept if no new one is uploaded.</div>}
                                     <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="liveUrl" className="text-right">Live URL</Label>
                                        <Input id="liveUrl" value={liveUrl} onChange={e => setLiveUrl(e.target.value)} className="col-span-3" />
                                    </div>
                                     <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="githubUrl" className="text-right">GitHub URL</Label>
                                        <Input id="githubUrl" value={githubUrl} onChange={e => setGithubUrl(e.target.value)} className="col-span-3" />
                                    </div>
                                     <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="price" className="text-right">Price ($)</Label>
                                        <Input id="price" type="number" placeholder="e.g., 499 (optional)" value={price} onChange={e => setPrice(e.target.value)} className="col-span-3" />
                                    </div>
                                </div>
                                <DialogFooter>
                                    <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                                    <Button type="submit" disabled={isSubmitting}>
                                        {isSubmitting ? 'Saving...' : editingProject ? 'Update Project' : 'Add Project'}
                                    </Button>
                                </DialogFooter>
                            </form>
                        </DialogContent>
                    </Dialog>
                </div>
            </CardHeader>
            <CardContent>
                {isLoading ? <p>Loading projects...</p> : projects.length > 0 ? (
                     <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Title</TableHead>
                                <TableHead>Tags</TableHead>
                                <TableHead>Price</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {projects.map((project) => (
                                <TableRow key={project.id}>
                                    <TableCell className="font-medium">{project.title}</TableCell>
                                    <TableCell>{project.tags.join(', ')}</TableCell>
                                    <TableCell>{project.price ? `$${project.price}`: 'Free'}</TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="icon" onClick={() => handleEditClick(project)}><Edit className="h-4 w-4"/></Button>
                                        <AlertDialog>
                                            <AlertDialogTrigger asChild>
                                                <Button variant="ghost" size="icon" className="text-destructive"><Trash2 className="h-4 w-4"/></Button>
                                            </AlertDialogTrigger>
                                            <AlertDialogContent>
                                                <AlertDialogHeader>
                                                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    This action cannot be undone. This will permanently delete the project.
                                                </AlertDialogDescription>
                                                </AlertDialogHeader>
                                                <AlertDialogFooter>
                                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                <AlertDialogAction onClick={() => handleDelete(project.id)}>Delete</AlertDialogAction>
                                                </AlertDialogFooter>
                                            </AlertDialogContent>
                                        </AlertDialog>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                ) : (
                    <div className="text-center py-24 text-muted-foreground border-2 border-dashed rounded-lg">
                        <p className="text-lg">No projects have been added yet.</p>
                        <p className="mt-2">Click "Add Project" to get started.</p>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}
