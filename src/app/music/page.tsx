

import { MusicPlayer } from '@/components/music-player';
import { Card, CardContent } from '@/components/ui/card';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { getAdminDb } from '@/lib/firebase-admin';
import type { Track } from '@/types';

async function getTracks(): Promise<Track[]> {
    const db = getAdminDb();
    if (!db) {
        return [];
    }
    try {
        const tracksCol = query(collection(db, 'tracks'), orderBy('uploadedAt', 'desc'));
        const trackSnapshot = await getDocs(tracksCol);
        return trackSnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
        } as Track));
    } catch(error) {
        console.error("Could not fetch tracks:", error);
        return [];
    }
}


export default async function MusicPage() {
  const tracks = await getTracks();

  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <header className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-6xl font-bold text-primary">
          My Music
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Beyond code, I create sounds. Here are some of my latest tracks.
          Plug in and enjoy the vibes.
        </p>
      </header>
      <main>
        {tracks.length > 0 ? (
          <div className="space-y-8">
            {tracks.map((track) => (
              <Card key={track.id} className="bg-card/80 backdrop-blur-sm">
                <CardContent className="p-4 md:p-6">
                  <MusicPlayer track={track} />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
           <div className="text-center py-24 text-muted-foreground bg-card rounded-lg">
            <p className="text-lg">The studio is quiet right now.</p>
            <p>I'm busy crafting new beats. Check back for new releases!</p>
          </div>
        )}
      </main>
    </div>
  );
}
