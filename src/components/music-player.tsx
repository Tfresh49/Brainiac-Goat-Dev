'use client';

import { useState, useRef, useEffect, type FC } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Play, Pause, Rewind, FastForward, Volume2, VolumeX } from 'lucide-react';
import type { Track } from '@/types';
import { cn } from '@/lib/utils';

interface MusicPlayerProps {
  track: Track;
  className?: string;
}

const formatTime = (seconds: number) => {
  const minutes = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${minutes}:${secs.toString().padStart(2, '0')}`;
};

export const MusicPlayer: FC<MusicPlayerProps> = ({ track, className }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      const setAudioData = () => {
        setDuration(audio.duration);
        setCurrentTime(audio.currentTime);
      };

      const setAudioTime = () => setCurrentTime(audio.currentTime);

      audio.addEventListener('loadeddata', setAudioData);
      audio.addEventListener('timeupdate', setAudioTime);

      audio.volume = isMuted ? 0 : volume;

      if (isPlaying) {
        audio.play().catch(e => console.error('Audio play failed:', e));
      } else {
        audio.pause();
      }

      return () => {
        audio.removeEventListener('loadeddata', setAudioData);
        audio.removeEventListener('timeupdate', setAudioTime);
      };
    }
  }, [isPlaying, volume, isMuted, track]);

  const togglePlayPause = () => {
    setIsPlaying(prev => !prev);
  };

  const handleTimeSliderChange = (value: number[]) => {
    if (audioRef.current) {
      audioRef.current.currentTime = value[0];
      setCurrentTime(value[0]);
    }
  };
  
  const handleVolumeChange = (value: number[]) => {
    const newVolume = value[0];
    setVolume(newVolume);
    if(audioRef.current) audioRef.current.volume = newVolume;
    if (newVolume > 0 && isMuted) {
      setIsMuted(false);
    }
  };

  const toggleMute = () => {
    setIsMuted(prev => !prev);
  };

  return (
    <div className={cn("flex flex-col md:flex-row items-center gap-6 p-4 rounded-lg bg-muted/50", className)}>
       <audio ref={audioRef} src={track.audioSrc} preload="metadata" />
      <div className="flex-shrink-0">
        <Image
          src={track.cover}
          alt={track.title}
          data-ai-hint={track.coverHint}
          width={128}
          height={128}
          className="rounded-md shadow-lg"
        />
      </div>
      <div className="w-full flex flex-col gap-3">
        <div>
          <h3 className="text-xl font-bold font-headline">{track.title}</h3>
          <p className="text-sm text-muted-foreground">{track.artist}</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>{formatTime(currentTime)}</span>
          <Slider
            value={[currentTime]}
            max={duration || 100}
            step={1}
            onValueChange={handleTimeSliderChange}
            className="w-full"
          />
          <span>{formatTime(duration)}</span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="hidden md:inline-flex">
              <Rewind className="h-5 w-5" />
            </Button>
            <Button size="lg" onClick={togglePlayPause} className="rounded-full w-14 h-14 bg-primary hover:bg-primary/90">
              {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6 ml-1" />}
            </Button>
            <Button variant="ghost" size="icon" className="hidden md:inline-flex">
              <FastForward className="h-5 w-5" />
            </Button>
          </div>
          <div className="flex items-center gap-2 w-full max-w-xs">
            <Button variant="ghost" size="icon" onClick={toggleMute}>
              {isMuted || volume === 0 ? <VolumeX className="h-5 w-5"/> : <Volume2 className="h-5 w-5" />}
            </Button>
            <Slider
              value={[isMuted ? 0 : volume]}
              max={1}
              step={0.01}
              onValueChange={handleVolumeChange}
              className="w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
