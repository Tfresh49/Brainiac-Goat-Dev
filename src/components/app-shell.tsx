import { DesktopSidebar } from '@/components/desktop-sidebar';
import { MobileNav } from '@/components/mobile-nav';
import { Chatbot } from '@/components/chatbot';

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <DesktopSidebar />
      <div className="md:pl-64">
        {children}
        <div className="md:hidden h-16" /> {/* Spacer for mobile nav */}
      </div>
      <MobileNav />
      <Chatbot />
    </div>
  );
}
