import { Shield } from 'lucide-react';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-muted/20">
      <div className="flex items-center gap-4 p-4 border-b bg-background">
         <Shield className="h-8 w-8 text-primary" />
         <div>
            <h1 className="text-xl font-bold font-headline">Admin Panel</h1>
            <p className="text-sm text-muted-foreground">Content Management</p>
         </div>
      </div>
      {children}
    </div>
  );
}
