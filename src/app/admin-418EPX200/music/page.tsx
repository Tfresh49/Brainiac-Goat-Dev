
'use client';

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { PlusCircle, Edit, Trash2, ArrowLeft } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { collection, addDoc, getDocs, deleteDoc, doc, updateDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { Track } from "@/types";
import { uploadImage } from "@/lib/imgbb";
import { uploadFileToFilesFm } from "@/lib/filesfm";
import Link from "next/link";


export default function AdminMusicPage() {
    const [tracks, setTracks = useState < (Track & {
        uploadedAt?: any
    })[]>([]);
        const [isLoading, setIsLoading] = useState(true);
        const [isSubmitting, setIsSubmitting] = useState(false);
        const [open, setOpen] = useState(false);
        const {
            toast
        } = useToast();

        // Form state
        const [title, setTitle] = useState('');
        const [artist, setArtist] = useState('');
        const [coverFile, setCoverFile] = useState < File | null > (null);
            const [audioFile, setAudioFile] = useState < File | null > (null);
                const [editingTrack, setEditingTrack] = useState < (Track & {
                    uploadedAt?: any
                }) | null > (null);

                const fetchTracks = async() => {
                    setIsLoading(true);
                    try {
                        const querySnapshot = await getDocs(collection(db(), "tracks"));
                        const tracksData = querySnapshot.docs.map(doc => ({
                            id: doc.id,
                            ...doc.data()
                        } as (Track & {
                            uploadedAt?: any
                        })));
                        setTracks(tracksData);
                    } catch (error) {
                        console.error("Error fetching tracks: ", error);
                        toast({
                            title: "Error",
                            description: "Failed to fetch music tracks.",
                            variant: 'destructive'
                        });
                    } finally {
                        setIsLoading(false);
                    }
                };

                useEffect(() => {
                    fetchTracks();
                }, []);

                const resetForm = () => {
                    setTitle('');
                    setArtist('');
                    setCoverFile(null);
                    setAudioFile(null);
                    setEditingTrack(null);
                };

                const handleEditClick = (track: Track & {
                    uploadedAt?: any
                }) => {
                    setEditingTrack(track);
                    setTitle(track.title);
                    setArtist(track.artist);
                    setOpen(true);
                };

                const handleDelete = async(trackId: string) => {
                    if (!confirm("Are you sure you want to delete this track? This action cannot be undone.")) return;
                    try {
                        await deleteDoc(doc(db(), "tracks", trackId));
                        toast({
                            title: "Success",
                            description: "Track deleted successfully."
                        });
                        fetchTracks();
                    } catch (error) {
                        console.error("Error deleting track: ", error);
                        toast({
                            title: "Error",
                            description: "Failed to delete track.",
                            variant: 'destructive'
                        });
                    }
                };

                const handleSubmit = async(e: React.FormEvent) => {
                    e.preventDefault();
                    if (!title || !artist || (!audioFile && !editingTrack)) {
                        toast({
                            title: "Validation Error",
                            description: "Please fill all required fields.",
                            variant: 'destructive'
                        });
                        return;
                    }

                    setIsSubmitting(true);
                    try {
                        let coverUrl = editingTrack?.cover || '';
                        let audioUrl = editingTrack?.audioSrc || '';

                        if (coverFile) {
                            toast({
                                title: "Uploading cover art..."
                            });
                            const uploadedCoverUrl = await uploadImage(coverFile);
                            if (uploadedCoverUrl) {
                                coverUrl = uploadedCoverUrl;
                            } else {
                                throw new Error("Cover image upload to ImgBB failed.");
                            }
                        }

                        if (audioFile) {
                            toast({
                                title: "Uploading audio file..."
                            });
                            const uploadedAudioUrl = await uploadFileToFilesFm(audioFile);
                            if (uploadedAudioUrl) {
                                audioUrl = uploadedAudioUrl;
                            } else {
                                throw new Error("Audio file upload to files.fm failed. Please check your API key or try again later.");
                            }
                        }

                        const trackData = {
                            title,
                            artist,
                            cover: coverUrl,
                            coverHint: 'album art',
                            audioSrc: audioUrl,
                            uploadedAt: serverTimestamp(),
                        };

                        if (editingTrack) {
                            const trackRef = doc(db(), "tracks", editingTrack.id);
                            await updateDoc(trackRef, {
                                title,
                                artist,
                                cover: coverUrl,
                                audioSrc: audioUrl
                            });
                            toast({
                                title: "Success",
                                description: "Track updated successfully."
                            });
                        } else {
                            await addDoc(collection(db(), "tracks"), trackData);
                            toast({
                                title: "Success",
                                description: "New track uploaded successfully."
                            });
                        }


                        fetchTracks();
                        setOpen(false);
                        resetForm();

                    } catch (error) {
                        console.error("Error saving track: ", error);
                        const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
                        toast({
                            title: "Error",
                            description: `Failed to save track: ${errorMessage}`,
                            variant: 'destructive'
                        });
                    } finally {
                        setIsSubmitting(false);
                    }
                };


                return ( <
                    Card >
                    <
                    CardHeader className = "flex flex-row items-center justify-between" >
                    <
                    div >
                    <
                    CardTitle > Music < /CardTitle> <
                    CardDescription > Upload and manage your music tracks. < /CardDescription> <
                    /div> <
                    div className = "flex items-center gap-4" >
                    <
                    Button variant = "outline"
                    asChild >
                    <
                    Link href = "/admin-418EPX200" >
                    <
                    ArrowLeft className = "mr-2 h-4 w-4" / >
                    Back to Dashboard <
                    /Link> <
                    /Button> <
                    Dialog open = {
                        open
                    }
                    onOpenChange = {
                        (isOpen) => {
                            setOpen(isOpen);
                            if (!isOpen) resetForm();
                        }
                    } >
                    <
                    DialogTrigger asChild >
                    <
                    Button >
                    <
                    PlusCircle className = "mr-2 h-4 w-4" / >
                    Upload Track <
                    /Button> <
                    /DialogTrigger> <
                    DialogContent className = "sm:max-w-[425px]" >
                    <
                    form onSubmit = {
                        handleSubmit
                    } >
                    <
                    DialogHeader >
                    <
                    DialogTitle > {
                        editingTrack ? 'Edit Track' : 'Upload New Track'
                    } < /DialogTitle> <
                    DialogDescription >
                    Enter the details for your music track.You must have a files.fm API key set in your.env file. <
                    /DialogDescription> <
                    /DialogHeader> <
                    div className = "grid gap-4 py-4" >
                    <
                    div className = "grid grid-cols-4 items-center gap-4" >
                    <
                    Label htmlFor = "title"
                    className = "text-right" >
                    Title <
                    /Label> <
                    Input id = "title"
                    value = {
                        title
                    }
                    onChange = {
                        e => setTitle(e.target.value)
                    }
                    className = "col-span-3" / >
                    <
                    /div> <
                    div className = "grid grid-cols-4 items-center gap-4" >
                    <
                    Label htmlFor = "artist"
                    className = "text-right" >
                    Artist <
                    /Label> <
                    Input id = "artist"
                    value = {
                        artist
                    }
                    onChange = {
                        e => setArtist(e.target.value)
                    }
                    className = "col-span-3" / >
                    <
                    /div> <
                    div className = "grid grid-cols-4 items-center gap-4" >
                    <
                    Label htmlFor = "cover"
                    className = "text-right" >
                    Cover Art <
                    /Label> <
                    Input id = "cover"
                    type = "file"
                    accept = "image/*"
                    onChange = {
                        e => setCoverFile(e.target.files ? e.target.files[0] : null)
                    }
                    className = "col-span-3" / >
                    <
                    /div> <
                    div className = "grid grid-cols-4 items-center gap-4" >
                    <
                    Label htmlFor = "audio"
                    className = "text-right" >
                    Audio File <
                    /Label> <
                    Input id = "audio"
                    type = "file"
                    accept = "audio/*"
                    onChange = {
                        e => setAudioFile(e.target.files ? e.target.files[0] : null)
                    }
                    className = "col-span-3" / >
                    <
                    /div> {
                        editingTrack?.audioSrc && !audioFile && < div className = "text-right col-span-4 text-sm text-muted-foreground" > Current audio file will be kept. < /div>} {
                            editingTrack?.cover && !coverFile && < div className = "text-right col-span-4 text-sm text-muted-foreground" > Current cover image will be kept. < /div>} <
                                /div> <
                                DialogFooter >
                                <
                                DialogClose asChild > < Button variant = "outline" > Cancel < /Button></DialogClose> <
                                Button type = "submit"
                                disabled = {
                                    isSubmitting
                                } > {
                                    isSubmitting ? 'Saving...' : editingTrack ? 'Update Track' : 'Upload'
                                } <
                                /Button> <
                                /DialogFooter> <
                                /form> <
                                /DialogContent> <
                                /Dialog> <
                                /div> <
                                /CardHeader> <
                                CardContent > {
                                    isLoading ? < p > Loading tracks... < /p> : tracks.length > 0 ? ( <
                                        Table >
                                        <
                                        TableHeader >
                                        <
                                        TableRow >
                                        <
                                        TableHead > Title < /TableHead> <
                                        TableHead > Artist < /TableHead> <
                                        TableHead className = "text-right" > Actions < /TableHead> <
                                        /TableRow> <
                                        /TableHeader> <
                                        TableBody > {
                                            tracks.map((track) => ( <
                                                TableRow key = {
                                                    track.id
                                                } >
                                                <
                                                TableCell className = "font-medium" > {
                                                    track.title
                                                } < /TableCell> <
                                                TableCell > {
                                                    track.artist
                                                } < /TableCell> <
                                                TableCell className = "text-right" >
                                                <
                                                Button variant = "ghost"
                                                size = "icon"
                                                onClick = {
                                                    () => handleEditClick(track)
                                                } > < Edit className = "h-4 w-4" / > < /Button> <
                                                Button variant = "ghost"
                                                size = "icon"
                                                className = "text-destructive"
                                                onClick = {
                                                    () => handleDelete(track.id)
                                                } > < Trash2 className = "h-4 w-4" / > < /Button> <
                                                /TableCell> <
                                                /TableRow>
                                            ))
                                        } <
                                        /TableBody> <
                                        /Table>
                                    ) : ( <
                                        div className = "text-center py-24 text-muted-foreground border-2 border-dashed rounded-lg" >
                                        <
                                        p className = "text-lg" > No music tracks have been uploaded. < /p> <
                                        p className = "mt-2" > Click "Upload Track" to add your music. < /p> <
                                        /div>
                                    )
                                } <
                                /CardContent> <
                                /Card>
                        )
                    } <
                    /content>
                </change>
                <change>
                    <file>/src/lib/filesfm.ts</file>
                    <description/>
                    <content><![CDATA[
'use server';

export async function uploadFileToFilesFm(file: File): Promise<string | null> {
  const apiKey = process.env.FILES_FM_API_KEY;
  if (!apiKey) {
    console.error('files.fm API key is not configured in .env file.');
    // We throw an error here so it can be caught by the calling function
    throw new Error('Server configuration error: files.fm API key is missing.');
  }

  const formData = new FormData();
  formData.append('file', file);

  try {
    const response = await fetch('https://api.files.fm/v2/files/upload', {
      method: 'POST',
      headers: {
        'api-key': apiKey,
      },
      body: formData,
    });

    const result = await response.json();

    if (response.ok && result.status === 'success' && result.data?.id) {
      const fileId = result.data.id;
      const infoResponse = await fetch(`https://api.files.fm/v2/files/get?files_id[]=${fileId}`, {
         headers: {
           'api-key': apiKey,
         }
      });
      const infoResult = await infoResponse.json();

      if(infoResult.status === 'success' && infoResult.data?.[fileId]?.download_url) {
         return infoResult.data[fileId].download_url;
      } else {
        console.error('files.fm get info failed:', infoResult);
        throw new Error('Could not retrieve file URL after upload.');
      }
    } else {
      console.error('files.fm upload failed:', result);
      throw new Error(`File upload failed: ${result.error?.message || 'Unknown error'}`);
    }
  } catch (error) {
    console.error('Error uploading to files.fm:', error);
    // Re-throw the error to be handled by the calling function
    throw error;
  }
}

                    