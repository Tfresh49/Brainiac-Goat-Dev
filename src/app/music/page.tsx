import { MusicPlayer } from '@/components/music-player';
import { tracks } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';

export default function MusicPage() {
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
      <main className="space-y-8">
        {tracks.map((track, index) => (
          <Card key={index} className="bg-card/80 backdrop-blur-sm">
            <CardContent className="p-4 md:p-6">
              <MusicPlayer track={track} />
            </CardContent>
          </Card>
        ))}
      </main>
    </div>
  );
}
