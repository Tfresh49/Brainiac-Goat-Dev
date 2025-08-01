import type { icons } from 'lucide-react';

export type NavItem = {
  title: string;
  href: string;
  icon: keyof typeof icons;
  label?: string;
};

export type Project = {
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
  };
};

export type Track = {
  title: string;
  artist: string;
  cover: string;
  coverHint: string;
  audioSrc: string;
};

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  images: { url: string; hint: string }[];
  publishedAt: Date;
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
    receivedAt: Date;
    status: 'New' | 'Read' | 'Archived';
    category: 'Feedback' | 'Fanmail' | 'Hire' | 'Collab';
};
