import type { Project, Track, NavItem, BlogPost, Inquiry, AdminNavItem } from '@/types';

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
];

export const adminNavItems: AdminNavItem[] = [
    {
        title: 'Dashboard',
        href: '/admin',
        icon: 'LayoutDashboard',
    },
    {
        title: 'Projects',
        href: '/admin/projects',
        icon: 'Code',
    },
    {
        title: 'Blog',
        href: '/admin/blog',
        icon: 'Rss',
    },
    {
        title: 'Music',
        href: '/admin/music',
        icon: 'Music',
    },
    {
        title: 'Inquiries',
        href: '/admin/inquiries',
        icon: 'Mail',
    },
    {
        title: 'Testimonials',
        href: '/admin/testimonials',
        icon: 'MessageSquare',
    }
];

export const projects: Project[] = [];

export const tracks: Track[] = [];

export const inquiries: Inquiry[] = [];

export const blogPosts: BlogPost[] = [];
