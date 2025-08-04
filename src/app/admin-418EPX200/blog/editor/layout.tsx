
import { AdminChatbot } from '@/components/admin-chatbot';

export default function EditorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      {children}
      <AdminChatbot />
    </div>
  );
}
