
'use client';

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { PlusCircle, Edit, Trash2, CheckCircle, XCircle, ArrowLeft } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import type { Testimonial } from "@/types";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

export default function AdminTestimonialsPage() {
    const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [open, setOpen] = useState(false);
    const { toast } = useToast();

    // Form state
    const [name, setName] = useState('');
    const [role, setRole] = useState('');
    const [message, setMessage] = useState('');
    const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null);

    const fetchTestimonials = async () => {
        setIsLoading(true);
        // Mock data fetching
        setTestimonials([]);
        setIsLoading(false);
    };

    useEffect(() => {
        fetchTestimonials();
    }, []);

    const resetForm = () => {
        setName('');
        setRole('');
        setMessage('');
        setEditingTestimonial(null);
    };

    const handleEditClick = (testimonial: Testimonial) => {
        setEditingTestimonial(testimonial);
        setName(testimonial.name);
        setRole(testimonial.role);
        setMessage(testimonial.message);
        setOpen(true);
    }
    
    const handleDelete = async (testimonialId: string) => {
        toast({ title: "Success", description: "Testimonial deleted successfully." });
        fetchTestimonials();
    };

    const handleToggleApprove = async (testimonial: Testimonial) => {
         toast({ title: "Success", description: `Testimonial status updated.` });
         fetchTestimonials();
    }
    
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || !message || !role) {
            toast({ title: "Validation Error", description: "Please fill in all required fields.", variant: 'destructive'});
            return;
        }
        
        setIsSubmitting(true);
        
        // Mock submission
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        toast({ title: "Success", description: "Testimonial saved successfully (mock)." });
        
        fetchTestimonials();
        setOpen(false);
        resetForm();

        setIsSubmitting(false);
    };


    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Testimonials</CardTitle>
                    <CardDescription>Manage testimonials from your collaborators and clients.</CardDescription>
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
                                Add Testimonial
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[625px]">
                            <form onSubmit={handleSubmit}>
                                <DialogHeader>
                                    <DialogTitle>{editingTestimonial ? 'Edit Testimonial' : 'Create New Testimonial'}</DialogTitle>
                                    <DialogDescription>
                                        Fill out the details for the testimonial.
                                    </DialogDescription>
                                </DialogHeader>
                                <div className="grid gap-4 py-4">
                                    <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="name" className="text-right">Name</Label>
                                        <Input id="name" value={name} onChange={(e) => setName(e.target.value)} className="col-span-3" />
                                    </div>
                                     <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="role" className="text-right">Role/Company</Label>
                                        <Input id="role" value={role} onChange={(e) => setRole(e.target.value)} className="col-span-3" />
                                    </div>
                                    <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="message" className="text-right">Message</Label>
                                        <Textarea id="message" value={message} onChange={(e) => setMessage(e.target.value)} className="col-span-3" rows={8}/>
                                    </div>
                                </div>
                                <DialogFooter>
                                    <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                                    <Button type="submit" disabled={isSubmitting}>
                                        {isSubmitting ? 'Saving...' : editingTestimonial ? 'Update Testimonial' : 'Create Testimonial'}
                                    </Button>
                                </DialogFooter>
                            </form>
                        </DialogContent>
                    </Dialog>
                </div>
            </CardHeader>
            <CardContent>
                 {isLoading ? <p>Loading testimonials...</p> : testimonials.length > 0 ? (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="hidden md:table-cell">Message</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {testimonials.map((t) => (
                                <TableRow key={t.id}>
                                    <TableCell className="font-medium">
                                        <div>{t.name}</div>
                                        <div className="text-sm text-muted-foreground">{t.role}</div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant={t.approved ? 'default' : 'secondary'}>
                                            {t.approved ? "Approved" : "Pending"}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="hidden md:table-cell max-w-sm truncate">{t.message}</TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="icon" onClick={() => handleToggleApprove(t)}>
                                            {t.approved ? <XCircle className="h-4 w-4 text-destructive" title="Unapprove" /> : <CheckCircle className="h-4 w-4 text-green-500" title="Approve"/>}
                                        </Button>
                                        <Button variant="ghost" size="icon" onClick={() => handleEditClick(t)}><Edit className="h-4 w-4"/></Button>
                                        <AlertDialog>
                                            <AlertDialogTrigger asChild>
                                                 <Button variant="ghost" size="icon" className="text-destructive"><Trash2 className="h-4 w-4"/></Button>
                                            </AlertDialogTrigger>
                                            <AlertDialogContent>
                                                <AlertDialogHeader>
                                                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    This action cannot be undone. This will permanently delete this testimonial.
                                                </AlertDialogDescription>
                                                </AlertDialogHeader>
                                                <AlertDialogFooter>
                                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                <AlertDialogAction onClick={() => handleDelete(t.id)}>Delete</AlertDialogAction>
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
                        <p className="text-lg">There are no testimonials to display.</p>
                        <p className="mt-2">Click "Add Testimonial" to feature one.</p>
                    </div>
                 )}
            </CardContent>
        </Card>
    )
}
