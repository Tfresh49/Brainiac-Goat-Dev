import type { icons } from 'lucide-react';

export type NavItem = {
  title: string;
  href: string;
  icon: keyof typeof icons;
  label?: string;
};

export type Project = {
  id: string;
  title: string;
  description: string;
  image: string;
  imageHint: string;
  livePreviewUrl: string;
  githubUrl: string;
  tags: string[];
  price?: number;
  downloadUrl?: string;
  stats: {
    likes: number;
    views: number;
    comments: number;
  };
};

export type Track = {
  id: string;
  title:string;
  artist: string;
  cover: string;
  coverHint: string;
  audioSrc: string;
  uploadedAt?: {
      seconds: number;
      nanoseconds: number;
  } | any;
};

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  imageHint: string;
  publishedAt: string; // Should always be a string for serialization
  tags: string[];
  stats: {
    likes: number;
    views: number;
    comments: number;
  };
  allowComments: boolean;
};

export type Inquiry = {
    id: string;
    name: string;
    email: string;
    message: string;
    receivedAt: {
      seconds: number;
      nanoseconds: number;
    } | any;
    status: 'New' | 'Read' | 'Archived';
    category: string;
};

export type AdminNavItem = {
  title: string;
  href: string;
  icon: keyof typeof icons;
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  message: string;
  approved: boolean;
  createdAt: string | any; // Allow string for serializability
};
