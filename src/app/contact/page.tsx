import { ContactForm } from '@/components/contact-form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Mail, Phone, MapPin } from 'lucide-react';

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
        <div className="space-y-6">
            <h3 className="text-2xl font-headline font-semibold">Contact Information</h3>
            <div className="space-y-4">
                <div className="flex items-center gap-4">
                    <Mail className="h-6 w-6 text-primary"/>
                    <a href="mailto:hello@tfresh.dev" className="hover:text-primary transition-colors">hello@tfresh.dev</a>
                </div>
                <div className="flex items-center gap-4">
                    <Phone className="h-6 w-6 text-primary"/>
                    <span>(555) 123-4567</span>
                </div>
                <div className="flex items-start gap-4">
                    <MapPin className="h-6 w-6 text-primary mt-1"/>
                    <span>Creative Studio<br/>123 Innovation Drive<br/>Tech City, 10101</span>
                </div>
            </div>
        </div>
      </main>
    </div>
  );
}
