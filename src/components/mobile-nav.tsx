'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navItems } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Icon } from '@/components/icon';

export function MobileNav() {
  const pathname = usePathname();
  const isAdminPage = pathname.startsWith('/admin');

  if (isAdminPage) {
    return null;
  }

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-card/80 backdrop-blur-sm border-t border-border flex justify-around items-center z-50">
      {navItems.filter(item => item.href !== '/admin/inquiries').map((item) => (
        <Link key={item.title} href={item.href}>
          <span
            className={cn(
              'flex flex-col items-center justify-center gap-1 w-full h-full transition-colors',
              pathname === item.href
                ? 'text-primary'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            <Icon name={item.icon} className="h-6 w-6" />
            <span className="text-xs font-medium">{item.title}</span>
          </span>
        </Link>
      ))}
    </nav>
  );
}
