
'use client';

import type { Testimonial } from '@/types';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { User } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TestimonialCardProps {
  testimonial: Testimonial;
  className?: string;
}

export function TestimonialCard({ testimonial, className }: TestimonialCardProps) {
  return (
    <Card className={cn("flex flex-col h-full bg-card/80 backdrop-blur-sm p-6", className)}>
       <CardContent className="flex-grow p-0">
         <p className="text-muted-foreground leading-relaxed">"{testimonial.message}"</p>
      </CardContent>
      <CardFooter className="p-0 mt-6">
         <div className="flex items-center gap-4">
            <Avatar>
                {/* Add a placeholder or dynamic image later */}
                <AvatarFallback><User/></AvatarFallback>
            </Avatar>
            <div>
                <p className="font-semibold">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
            </div>
         </div>
      </CardFooter>
    </Card>
  );
}
