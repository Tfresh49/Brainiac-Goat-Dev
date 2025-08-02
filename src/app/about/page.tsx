
'use client';

import { useState, useEffect } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { User, Image as ImageIcon, Code, Music, Rss, Handshake, Mail } from 'lucide-react';
import Image from 'next/image';
import { doc, getDoc, setDoc, increment } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useToast } from '@/hooks/use-toast';


export default function AboutPage() {
  const [followers, setFollowers] = useState<number | null>(null);
  const [isFollowing, setIsFollowing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  // Fetch initial follower count
  useEffect(() => {
    const fetchFollowerCount = async () => {
      try {
        const firestore = db();
        const followerDocRef = doc(firestore, 'siteStats', 'followers');
        const docSnap = await getDoc(followerDocRef);
        if (docSnap.exists()) {
          setFollowers(docSnap.data().count);
        } else {
          // If the document doesn't exist, initialize it
          await setDoc(followerDocRef, { count: 1200000 }); // Initial mock count
          setFollowers(1200000);
        }
      } catch (error) {
        console.error("Error fetching follower count:", error);
        toast({ title: "Error", description: "Could not fetch follower data.", variant: 'destructive'});
      } finally {
        setIsLoading(false);
      }
    };

    fetchFollowerCount();
  }, [toast]);

  // Check local storage for follow status
  useEffect(() => {
    const storedStatus = localStorage.getItem('isFollowingTfresh');
    if (storedStatus === 'true') {
      setIsFollowing(true);
    }
  }, []);

  const handleFollowToggle = async () => {
    if (isLoading) return;

    try {
      const firestore = db();
      const followerDocRef = doc(firestore, 'siteStats', 'followers');
      if (isFollowing) {
        // Unfollow logic - we don't decrement the count as per your request
        localStorage.setItem('isFollowingTfresh', 'false');
        setIsFollowing(false);
        toast({ title: "Unfollowed", description: "You are no longer following Tfresh." });
      } else {
        // Follow logic
        await setDoc(followerDocRef, { count: increment(1) }, { merge: true });
        localStorage.setItem('isFollowingTfresh', 'true');
        setIsFollowing(true);
        // Optimistically update the local state
        setFollowers(prev => (prev ? prev + 1 : 1));
        toast({ title: "Followed!", description: "Thanks for following Tfresh!" });
      }
    } catch (error) {
       console.error("Error updating follower count:", error);
       toast({ title: "Error", description: "An error occurred. Please try again.", variant: 'destructive'});
    }
  };


  return (
    <div className="container mx-auto px-0 md:px-4 py-8">
      <Card className="overflow-hidden border-0 md:border md:rounded-lg">
        <div className="relative h-48 md:h-64 lg:h-80">
          <Image
            src="https://placehold.co/1200x400.png"
            alt="Cover Photo"
            data-ai-hint="abstract background"
            className="object-cover w-full h-full"
            fill
          />
        </div>
        <div className="px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center md:items-end -mt-16 md:-mt-20 space-x-0 md:space-x-4">
            <div className="relative">
              <Avatar className="w-32 h-32 md:w-40 md:h-40 border-4 border-background rounded-full shadow-lg">
                <AvatarImage src="https://placehold.co/400x400.png" data-ai-hint="profile picture" />
                <AvatarFallback>
                  <User className="w-16 h-16" />
                </AvatarFallback>
              </Avatar>
              <div className="absolute top-0 right-0 w-8 h-8 bg-green-500 border-4 border-background rounded-full" title="Story Available"></div>
            </div>
            <div className="flex-grow text-center md:text-left pt-4 md:pb-4">
              <h1 className="text-3xl md:text-4xl font-bold font-headline">Testimony Fresh 'Tfresh'</h1>
              <p className="text-muted-foreground">@Brainiac-Goat-Dev</p>
            </div>
            <div className="flex items-center gap-4 pt-4 md:pt-0">
               <div className="text-center">
                    <p className="font-bold text-xl">
                      {followers ? followers.toLocaleString() : '1.2M'}
                    </p>
                    <p className="text-sm text-muted-foreground">Followers</p>
               </div>
               <Button onClick={handleFollowToggle} disabled={isLoading}>
                {isFollowing ? 'Unfollow' : 'Follow Me'}
               </Button>
            </div>
          </div>
          
          <div className="mt-6 text-center md:text-left max-w-2xl">
            <p className="text-lg text-muted-foreground">
                Creative music artist, web developer, and content creator. I build beautiful, interactive, and performant digital experiences where technology meets art.
            </p>
          </div>
        </div>

        <div className="mt-6">
          <Tabs defaultValue="main" className="w-full">
            <TabsList className="grid w-full grid-cols-3 md:grid-cols-6 h-auto">
              <TabsTrigger value="main"><Rss className="w-4 h-4 mr-2"/>Main</TabsTrigger>
              <TabsTrigger value="gallery"><ImageIcon className="w-4 h-4 mr-2"/>Gallery</TabsTrigger>
              <TabsTrigger value="projects"><Code className="w-4 h-4 mr-2"/>Projects</TabsTrigger>
              <TabsTrigger value="blogs"><Rss className="w-4 h-4 mr-2"/>Blogs</TabsTrigger>
              <TabsTrigger value="music"><Music className="w-4 h-4 mr-2"/>Music</TabsTrigger>
              <TabsTrigger value="sponsors"><Handshake className="w-4 h-4 mr-2"/>Sponsors</TabsTrigger>
            </TabsList>
            <CardContent className="py-8 px-4 md:px-6">
              <TabsContent value="main">
                <h2 className="text-2xl font-headline font-bold mb-4">Recent Activity</h2>
                <div className="text-center py-16 text-muted-foreground">
                  <p>No recent activity to show.</p>
                  <p className="text-sm">Check back later for updates!</p>
                </div>
              </TabsContent>
               <TabsContent value="gallery">
                <h2 className="text-2xl font-headline font-bold mb-4">Gallery</h2>
                 <div className="text-center py-16 text-muted-foreground">
                    <p>The gallery is currently empty.</p>
                 </div>
              </TabsContent>
              <TabsContent value="projects">
                 <h2 className="text-2xl font-headline font-bold mb-4">Projects</h2>
                 <div className="text-center py-16 text-muted-foreground">
                    <p>No projects to display at the moment.</p>
                 </div>
              </TabsContent>
              <TabsContent value="blogs">
                 <h2 className="text-2xl font-headline font-bold mb-4">Blogs</h2>
                 <div className="text-center py-16 text-muted-foreground">
                    <p>No blog posts have been published yet.</p>
                 </div>
              </TabsContent>
              <TabsContent value="music">
                 <h2 className="text-2xl font-headline font-bold mb-4">Music</h2>
                 <div className="text-center py-16 text-muted-foreground">
                    <p>No music tracks available right now.</p>
                 </div>
              </TabsContent>
              <TabsContent value="sponsors">
                 <h2 className="text-2xl font-headline font-bold mb-4">Sponsors</h2>
                 <div className="text-center py-16 text-muted-foreground">
                    <p>No sponsors to feature at this time.</p>
                 </div>
              </TabsContent>
            </CardContent>
          </Tabs>
        </div>
      </Card>
    </div>
  );
}
