
'use client';

import Link from 'next/link';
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

export default function AdminDashboard() {
  const quickStats = [
    { name: 'Projects', value: 0, icon: 'Code' },
    { name: 'Blog Posts', value: 0, icon: 'Rss' },
    { name: 'Music Tracks', value: 0, icon: 'Music' },
    { name: 'New Inquiries', value: 0, icon: 'Mail' },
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
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                managed in the admin panel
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
