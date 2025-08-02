
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { PlusCircle, Edit, Trash2 } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// Mock data - will be replaced with Firebase data
const tracks: any[] = [];


export default function AdminMusicPage() {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Music</CardTitle>
                    <CardDescription>Upload and manage your music tracks.</CardDescription>
                </div>
                 <Dialog>
                    <DialogTrigger asChild>
                        <Button>
                            <PlusCircle className="mr-2 h-4 w-4"/>
                            Upload Track
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                        <DialogTitle>Upload New Track</DialogTitle>
                        <DialogDescription>
                            Enter the details for your new music track.
                        </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="title" className="text-right">
                                Title
                                </Label>
                                <Input id="title" className="col-span-3" />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="artist" className="text-right">
                                Artist
                                </Label>
                                <Input id="artist" className="col-span-3" />
                            </div>
                             <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="cover" className="text-right">
                                Cover Art
                                </Label>
                                <Input id="cover" type="file" className="col-span-3" />
                            </div>
                             <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="audio" className="text-right">
                                Audio File
                                </Label>
                                <Input id="audio" type="file" className="col-span-3" />
                            </div>
                        </div>
                        <DialogFooter>
                        <Button type="submit">Upload</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </CardHeader>
            <CardContent>
                 {tracks.length > 0 ? (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Title</TableHead>
                                <TableHead>Artist</TableHead>
                                <TableHead>Uploaded At</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {/* Map over tracks here */}
                        </TableBody>
                    </Table>
                 ) : (
                    <div className="text-center py-24 text-muted-foreground border-2 border-dashed rounded-lg">
                        <p className="text-lg">No music tracks have been uploaded.</p>
                        <p className="mt-2">Click "Upload Track" to add your music.</p>
                    </div>
                 )}
            </CardContent>
        </Card>
    )
}
