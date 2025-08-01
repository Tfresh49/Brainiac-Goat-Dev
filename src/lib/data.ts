import type { Project, Track, NavItem, BlogPost, Inquiry } from '@/types';

export const navItems: NavItem[] = [
  {
    title: 'Home',
    href: '/',
    icon: 'Home',
  },
  {
    title: 'About',
    href: '/about',
    icon: 'User',
  },
  {
    title: 'Projects',
    href: '/projects',
    icon: 'Code',
  },
  {
    title: 'Music',
    href: '/music',
    icon: 'Music',
  },
  {
    title: 'Blog',
    href: '/blog',
    icon: 'Rss',
  },
  {
    title: 'Contact',
    href: '/contact',
    icon: 'Send',
  },
  {
    title: 'Admin',
    href: '/admin/inquiries',
    icon: 'Shield',
  },
];

export const projects: Project[] = [];

export const tracks: Track[] = [];

export const inquiries: Inquiry[] = [];


export const blogPosts: BlogPost[] = [];
