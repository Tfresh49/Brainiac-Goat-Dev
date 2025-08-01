'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navItems } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Github, Twitter, Linkedin, Rss } from 'lucide-react';
import { Icon } from '@/components/icon';

export function DesktopSidebar() {
  const pathname = usePathname();
  const isAdminPage = pathname.startsWith('/admin');

  if (isAdminPage) {
    return null;
  }

  return (
    <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0">
      <div className="flex-1 flex flex-col min-h-0 bg-card border-r border-border">
        <div className="flex-1 flex flex-col p-4 overflow-y-auto">
          <div className="flex items-center flex-shrink-0 px-2 mb-8">
            <Link href="/" className="flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-8 w-8 text-primary"
              >
                <path d="M18 8V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v2" />
                <path d="M18 10v3a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-3" />
                <path d="M6 18h12" />
                <path d="m11.1 12.1-1.41 1.41" />
                <path d="m14.3 15.3-1.41 1.41" />
                <path d="m12.9 12.1 1.41 1.41" />
                <path d="m9.7 15.3 1.41 1.41" />
              </svg>
              <span className="text-2xl font-bold font-headline text-primary">
                Tfresh
              </span>
            </Link>
          </div>
          <nav className="flex-1 space-y-2">
            {navItems.filter(item => item.href !== '/admin/inquiries').map((item) => (
              <Link key={item.title} href={item.href}>
                <span
                  className={cn(
                    'group flex items-center px-3 py-2 text-base font-medium rounded-md transition-colors',
                    pathname === item.href
                      ? 'bg-accent text-accent-foreground'
                      : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                  )}
                >
                  <Icon name={item.icon} className="mr-3 h-5 w-5" />
                  {item.title}
                </span>
              </Link>
            ))}
          </nav>
        </div>
        <div className="p-4 border-t border-border">
          <div className="flex justify-center gap-4">
            <Button variant="ghost" size="icon" asChild>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github className="h-5 w-5" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <Twitter className="h-5 w-5" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </aside>
  );
}
