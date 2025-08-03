
import { ContactForm } from '@/components/contact-form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Mail, Phone, MapPin } from 'lucide-react';

// A helper component for social links
const SocialLink = ({ href, icon: Icon, children }: { href: string, icon: React.ElementType, children: React.ReactNode }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
        <div className="bg-muted p-3 rounded-full group-hover:bg-primary transition-colors">
            <Icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors"/>
        </div>
        <div>
            {children}
        </div>
    </a>
);


// Using custom SVG for WhatsApp and Telegram as they are not in lucide-react
const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 14c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.2-.6.7-.8.9-.1.1-.3.1-.5.1-.2 0-1-.4-1.9-1.1-.7-.6-1.2-1.4-1.3-1.6-.1-.2 0-.4.1-.5.1-.1.2-.2.4-.4.1-.1.2-.2.3-.4.1-.2.1-.3 0-.4-.1-.1-1.7-4.1-1.9-4.5-.2-.4-.5-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9 0 1.2.8 2.2 1 2.4.1.2 1.5 2.3 3.7 3.2.5.2.9.4 1.2.5.5.2 1 .1 1.3-.1.4-.2.6-.7.8-.9.2-.2.2-.4.1-.5-0.1-0.1-0.4-0.2-0.6-0.3zM12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8-3.6 8-8 8z"/></svg>
);

const TelegramIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.69 6.69l-1.42 6.56c-.14.65-.54.81-1.08.5l-2.16-.85-1.04 1c-.1.1-.19.19-.38.19-.24 0-.47-.11-.64-.27l.15-2.18 4.93-4.46c.21-.19-.05-.3-.33-.11l-6.1 3.83-2.12-.66c-.65-.2-.67-.66.13-1l11.2-4.33c.56-.21 1.05.13.88.85z"/></svg>
);


export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <header className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-6xl font-bold text-primary">
          Get In Touch
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Have a project in mind, a question, or just want to say hi? I'd love to hear from you.
        </p>
      </header>
      <main className="grid md:grid-cols-3 gap-12">
        <div className="md:col-span-2">
            <ContactForm />
        </div>
        <div className="space-y-8">
            <div>
                <h3 className="text-2xl font-headline font-semibold mb-4">Contact Information</h3>
                <div className="space-y-4">
                     <div className="flex items-start gap-4">
                        <Mail className="h-6 w-6 text-primary mt-1"/>
                        <a href="mailto:brainiacgoatdev@gmail.com" className="hover:text-primary transition-colors">brainiacgoatdev@gmail.com</a>
                    </div>
                    <div className="flex items-start gap-4">
                        <MapPin className="h-6 w-6 text-primary mt-1"/>
                        <span>Creative Studio<br/>Lagos, Nigeria</span>
                    </div>
                </div>
            </div>
             <div>
                <h3 className="text-2xl font-headline font-semibold mb-4">Connect on Socials</h3>
                <div className="space-y-4">
                   <SocialLink href="https://wa.me/2349012345678" icon={WhatsAppIcon}>
                       <p className="font-semibold">WhatsApp</p>
                       <p className="text-sm text-muted-foreground">Chat with me directly</p>
                   </SocialLink>
                   <SocialLink href="https://t.me/tfresh" icon={TelegramIcon}>
                       <p className="font-semibold">Telegram</p>
                       <p className="text-sm text-muted-foreground">Join my channel</p>
                   </SocialLink>
                </div>
            </div>
        </div>
      </main>
    </div>
  );
}
