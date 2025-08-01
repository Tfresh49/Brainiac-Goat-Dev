'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import { Button } from '@/components/ui/button';
import Autoplay from 'embla-carousel-autoplay';
import { ArrowRight, Code, Send } from 'lucide-react';

const slides = [
  {
    src: 'https://placehold.co/1920x1080.png',
    alt: 'Abstract code background',
    hint: 'abstract code',
  },
  {
    src: 'https://placehold.co/1920x1080.png',
    alt: 'Music production setup',
    hint: 'music studio',
  },
  {
    src: 'https://placehold.co/1920x1080.png',
    alt: 'Modern cityscape at night',
    hint: 'city night',
  },
];

export function HeroSlideshow() {
  return (
    <section className="relative h-[60vh] md:h-[80vh] w-full overflow-hidden">
      <Carousel
        className="absolute inset-0 w-full h-full"
        plugins={[
          Autoplay({
            delay: 5000,
            stopOnInteraction: false,
            stopOnMouseEnter: true,
          }),
        ]}
        opts={{
          loop: true,
        }}
      >
        <CarouselContent className="h-full">
          {slides.map((slide, index) => (
            <CarouselItem key={index} className="h-full">
              <Image
                src={slide.src}
                alt={slide.alt}
                data-ai-hint={slide.hint}
                fill
                className="object-cover"
                priority={index === 0}
              />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
      <div className="relative h-full flex flex-col items-center justify-end text-center z-10 pb-12 md:pb-24 px-4">
        <h1 className="font-headline text-4xl md:text-7xl font-bold tracking-tight text-foreground">
          Creative Developer & Musician
        </h1>
        <p className="mt-4 md:mt-6 max-w-2xl text-lg md:text-xl text-muted-foreground">
          Building innovative web experiences and crafting unique soundscapes.
          Welcome to my digital world.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <Button size="lg" asChild>
            <Link href="/projects">
              <Code className="mr-2 h-5 w-5" />
              View My Work
            </Link>
          </Button>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/contact">
              <Send className="mr-2 h-5 w-5" />
              Get In Touch
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
