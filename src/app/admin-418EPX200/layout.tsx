
'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Shield } from 'lucide-react';
import { adminNavItems } from '@/lib/data';
import Link from 'next/link';
import { Icon } from '@/components/icon';
import { Button } from '@/components/ui/button';
import { AdminChatbot } from '@/components/admin-chatbot';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isClient) {
      const isAuthenticated = localStorage.getItem('tfresh-admin-auth') === 'true';
      if (!isAuthenticated && pathname !== '/admin-418EPX200/login') {
        router.push('/admin-418EPX200/login');
      }
    }
  }, [isClient, pathname, router]);
  
  const handleLogout = () => {
    localStorage.removeItem('tfresh-admin-auth');
    router.push('/admin-418EPX200/login');
  };

  if (!isClient) {
    // Render nothing or a loading spinner on the server to avoid flash of content
    return null;
  }
  
  const isLoginPage = pathname === '/admin-418EPX200/login';
  const isEditorPage = pathname.startsWith('/admin-418EPX200/blog/editor');

  if (isLoginPage || isEditorPage) {
      return <>{children}</>;
  }


  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-muted/40 md:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <Link href="/admin-418EPX200" className="flex items-center gap-2 font-semibold">
              <Shield className="h-6 w-6 text-primary" />
              <span className="">Tfresh Admin</span>
            </Link>
          </div>
          <div className="flex-1">
            <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
              {adminNavItems.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
                >
                  <Icon name={item.icon} className="h-4 w-4" />
                  {item.title}
                </Link>
              ))}
            </nav>
          </div>
           <div className="mt-auto p-4">
            <Button onClick={handleLogout} variant="outline" className="w-full">
              Logout
            </Button>
          </div>
        </div>
      </div>
      <div className="flex flex-col">
         <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6">
            <div className='w-full flex-1'>
                 <h1 className="text-xl font-bold font-headline">Dashboard</h1>
            </div>
         </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
            {children}
        </main>
      </div>
      <AdminChatbot />
    </div>
  );
}
