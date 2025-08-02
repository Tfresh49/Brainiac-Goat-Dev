
'use client';

import { useState, useEffect } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Eye, Archive, Trash2, RefreshCw, ArrowLeft } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { collection, getDocs, orderBy, query, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Inquiry } from '@/types';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';

export default function InquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  const fetchInquiries = async () => {
    setIsLoading(true);
    try {
      const firestore = db();
      const q = query(collection(firestore, "inquiries"), orderBy("receivedAt", "desc"));
      const querySnapshot = await getDocs(q);
      const inquiriesData = querySnapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          receivedAt: data.receivedAt?.toDate ? data.receivedAt.toDate() : new Date(),
        } as Inquiry;
      });
      setInquiries(inquiriesData);
    } catch (error) {
      console.error("Error fetching inquiries: ", error);
      toast({ title: "Error", description: "Failed to fetch inquiries.", variant: 'destructive' });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  const updateStatus = async (id: string, status: 'Read' | 'Archived') => {
    try {
      const firestore = db();
      const inquiryRef = doc(firestore, "inquiries", id);
      await updateDoc(inquiryRef, { status });
      toast({ title: "Success", description: `Inquiry marked as ${status}.`});
      fetchInquiries();
    } catch (error) {
       toast({ title: "Error", description: "Could not update status.", variant: 'destructive' });
    }
  };
  
  const deleteInquiry = async (id: string) => {
    try {
      const firestore = db();
      await deleteDoc(doc(firestore, "inquiries", id));
      toast({ title: "Success", description: "Inquiry deleted." });
      fetchInquiries();
    } catch (error) {
      toast({ title: "Error", description: "Could not delete inquiry.", variant: 'destructive' });
    }
  };

  return (
    <Card>
       <CardHeader className="flex flex-row items-center justify-between">
        <div>
            <CardTitle>Contact Inquiries</CardTitle>
            <CardDescription>A list of messages received from the contact form.</CardDescription>
        </div>
        <div className='flex items-center gap-4'>
             <Button variant="outline" asChild>
                <Link href="/admin-418EPX200">
                    <ArrowLeft className="mr-2 h-4 w-4"/>
                    Back to Dashboard
                </Link>
            </Button>
            <Button onClick={fetchInquiries} disabled={isLoading} variant="outline" size="sm">
                <RefreshCw className={cn("mr-2 h-4 w-4", isLoading && "animate-spin")} />
                Refresh
            </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">Status</TableHead>
                <TableHead>From</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="hidden md:table-cell">Message</TableHead>
                <TableHead className="hidden md:table-cell">Received</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center">
                    Loading inquiries...
                  </TableCell>
                </TableRow>
              ) : inquiries.length > 0 ? (
                inquiries.map((inquiry) => (
                  <TableRow key={inquiry.id}>
                    <TableCell>
                      <Badge
                        variant={
                          inquiry.status === 'New'
                            ? 'default'
                            : inquiry.status === 'Read'
                            ? 'secondary'
                            : 'outline'
                        }
                        className={cn(
                          inquiry.status === 'New' &&
                            'bg-accent text-accent-foreground'
                        )}
                      >
                        {inquiry.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{inquiry.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {inquiry.email}
                      </div>
                    </TableCell>
                    <TableCell>
                        <Badge variant="outline">{inquiry.category}</Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell max-w-sm truncate">
                      {inquiry.message}
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-muted-foreground">
                      {format(inquiry.receivedAt, 'PPp')}
                    </TableCell>
                    <TableCell className="text-right">
                      {inquiry.status === 'New' && (
                        <Button variant="ghost" size="icon" onClick={() => updateStatus(inquiry.id, 'Read')}>
                            <Eye className="h-4 w-4" title="Mark as Read" />
                        </Button>
                      )}
                      {inquiry.status !== 'Archived' && (
                         <Button variant="ghost" size="icon" onClick={() => updateStatus(inquiry.id, 'Archived')}>
                            <Archive className="h-4 w-4" title="Archive" />
                        </Button>
                      )}
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <Button variant="ghost" size="icon" className="text-destructive"><Trash2 className="h-4 w-4" title="Delete"/></Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    This action cannot be undone. This will permanently delete this inquiry.
                                </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={() => deleteInquiry(inquiry.id)}>Delete</AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="h-24 text-center text-muted-foreground"
                  >
                    No inquiries found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
