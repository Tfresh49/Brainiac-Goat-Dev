
'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { adminNavItems } from '@/lib/data';
import { Icon } from '@/components/icon';
import { ArrowRight } from 'lucide-react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Skeleton } from '@/components/ui/skeleton';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    projects: 0,
    blogPosts: 0,
    musicTracks: 0,
    newInquiries: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const firestore = db();
        const projectsSnapshot = await getDocs(collection(firestore, 'projects'));
        const blogPostsSnapshot = await getDocs(collection(firestore, 'blogPosts'));
        const tracksSnapshot = await getDocs(collection(firestore, 'tracks'));
        const inquiriesSnapshot = await getDocs(collection(firestore, 'inquiries'));
        
        const newInquiriesCount = inquiriesSnapshot.docs.filter(doc => doc.data().status === 'New').length;

        setStats({
          projects: projectsSnapshot.size,
          blogPosts: blogPostsSnapshot.size,
          musicTracks: tracksSnapshot.size,
          newInquiries: newInquiriesCount,
        });
      } catch (error) {
        console.error("Error fetching stats:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, []);

  const quickStats = [
    { name: 'Projects', value: stats.projects, icon: 'Code' },
    { name: 'Blog Posts', value: stats.blogPosts, icon: 'Rss' },
    { name: 'Music Tracks', value: stats.musicTracks, icon: 'Music' },
    { name: 'New Inquiries', value: stats.newInquiries, icon: 'Mail' },
  ];

  return (
    <div className="flex-1 space-y-4">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {quickStats.map((stat) => (
          <Card key={stat.name}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.name}</CardTitle>
              <Icon name={stat.icon as any} className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <Skeleton className="h-8 w-1/4" />
              ) : (
                <div className="text-2xl font-bold">{stat.value}</div>
              )}
              <p className="text-xs text-muted-foreground">
                Total {stat.name.toLowerCase()}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div>
        <Card>
          <CardHeader>
            <CardTitle>Content Management</CardTitle>
            <CardDescription>
              Manage all content across your portfolio from one place.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            {adminNavItems
              .filter((item) => item.href !== '/admin-418EPX200')
              .map((item) => (
                <Link href={item.href} key={item.title} className='block'>
                  <div className="p-4 rounded-lg border bg-card hover:bg-muted/50 transition-colors flex items-center justify-between">
                     <div className='flex items-center gap-4'>
                        <Icon name={item.icon} className="h-6 w-6 text-primary" />
                        <span className='font-semibold'>{item.title}</span>
                     </div>
                     <Button variant='ghost' size='icon'>
                        <ArrowRight className="h-4 w-4" />
                     </Button>
                  </div>
                </Link>
              ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
