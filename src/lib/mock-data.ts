
import type { Project, BlogPost, Track, Testimonial, Inquiry } from '@/types';

export const mockProjects: Project[] = [
    {
        id: '1',
        title: 'AI-Powered Music Visualizer',
        description: 'A web application that generates real-time visuals for any music track using a custom-trained generative adversarial network (GAN). Built with Next.js, WebGL, and a Python backend.',
        image: 'https://i.ibb.co/6yvtyNn/dillon-kydd-XGv-Far-Cj-TCs-unsplash.jpg',
        imageHint: 'abstract visuals',
        livePreviewUrl: 'https://example.com/ai-visualizer',
        githubUrl: 'https://github.com/Tfresh/ai-visualizer',
        tags: ['Next.js', 'WebGL', 'AI', 'Python', 'GAN'],
        price: 499,
        stats: { likes: 1200, views: 15000, comments: 45 },
        createdAt: new Date(2023, 10, 15).toISOString(),
    },
    {
        id: '2',
        title: 'Tfresh Portfolio v3',
        description: 'My personal portfolio site (the one you are on right now!) showcasing my projects, music, and thoughts. Developed with Next.js, Tailwind CSS, and lots of love.',
        image: 'https://i.ibb.co/VMyPzpt/michal-kubalczyk-Wecsv-A-gr-s-unsplash.jpg',
        imageHint: 'code on screen',
        livePreviewUrl: '/',
        githubUrl: 'https://github.com/Tfresh/portfolio-v3',
        tags: ['Next.js', 'TypeScript', 'TailwindCSS', 'Genkit'],
        stats: { likes: 850, views: 9800, comments: 32 },
        createdAt: new Date(2023, 8, 20).toISOString(),
    }
];

export const mockBlogPosts: BlogPost[] = [
    {
        id: '1',
        slug: 'mastering-generative-ai-in-nextjs',
        title: 'Mastering Generative AI in Next.js with Genkit',
        excerpt: 'A deep dive into integrating Google\'s Genkit to build powerful, AI-driven features in modern web applications. From chatbots to image generation, we cover it all.',
        content: `
## The Power of AI in Modern Web Apps
Generative AI is transforming the web. In this post, we'll explore how to harness Google's Genkit to build powerful AI features directly into a Next.js application.

### What is Genkit?
Genkit is a framework from Firebase that simplifies the development of AI-powered features. It provides a structured way to define prompts, manage models, and integrate AI flows into your server-side logic.

\`\`\`typescript
import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MyPrompt = ai.definePrompt({
  name: 'myPrompt',
  input: {schema: z.string()},
  output: {schema: z.string()},
  prompt: 'Answer this question: {{{prompt}}}',
});
\`\`\`

The code above shows a simple Genkit prompt definition. It specifies the input and output schemas and provides the core prompt text.

![An illustration of a robot thinking](https://placehold.co/800x400.png "data-ai-hint=robot thinking")

### Integrating with Server Components
The real magic happens when you combine Genkit with Next.js Server Components. You can call AI flows directly from your page components, allowing for dynamic, server-rendered AI content.

- Pre-render AI content on the server for faster load times.
- Securely manage API keys and prompts on the backend.
- Create complex flows that combine multiple AI models or tools.

This approach provides a seamless experience for the user while keeping the complex logic on the server.
        `,
        image: 'https://i.ibb.co/sKxT1F1/domenico-loia-h-GV2-Tf-Oh0ns-unsplash.jpg',
        imageHint: 'ai robot illustration',
        publishedAt: new Date(2023, 11, 5).toISOString(),
        tags: ['AI', 'Genkit', 'Next.js', 'Web Development'],
        stats: { likes: 500, views: 8000, comments: 22 },
        allowComments: true
    },
    {
        id: '2',
        slug: 'the-art-of-sound-design',
        title: 'The Art of Sound Design in Music Production',
        excerpt: 'Exploring the creative process behind crafting unique sounds and textures that make a track stand out. From synthesizers to found sounds, let\'s get creative.',
        content: 'Full markdown content for sound design blog post...',
        image: 'https://placehold.co/600x400.png',
        imageHint: 'music production gear',
        publishedAt: new Date(2023, 10, 2).toISOString(),
        tags: ['Music Production', 'Sound Design', 'Creative'],
        stats: { likes: 780, views: 12000, comments: 45 },
        allowComments: true
    },
    {
        id: '3',
        slug: 'why-i-chose-tailwind-css',
        title: 'Why I Chose Tailwind CSS for My Portfolio',
        excerpt: 'A look into the pros and cons of utility-first CSS and why it was the right choice for building a flexible and maintainable design system for this site.',
        content: 'Full markdown content for Tailwind CSS blog post...',
        image: 'https://placehold.co/600x400.png',
        imageHint: 'css code',
        publishedAt: new Date(2023, 9, 15).toISOString(),
        tags: ['Web Development', 'CSS', 'TailwindCSS', 'Next.js'],
        stats: { likes: 450, views: 6500, comments: 18 },
        allowComments: true
    },
];

export const mockTracks: Track[] = [
    {
        id: '1',
        title: 'Quantum Entanglement',
        artist: 'Tfresh',
        cover: 'https://i.ibb.co/yQn7M70/joel-filipe-Qwo-NAh-UNm-Y-unsplash.jpg',
        coverHint: 'abstract space art',
        audioSrc: 'https://catbox.moe/files/a2b3c4d5.mp3', // Placeholder URL
        uploadedAt: new Date(2023, 9, 30),
    },
];

export const mockTestimonials: Testimonial[] = [
    {
        id: '1',
        name: 'Jane Doe',
        role: 'CEO, Tech Innovations Inc.',
        message: 'Working with Tfresh was a game-changer. His ability to blend technical expertise with a keen artistic eye resulted in a product that was both functional and beautiful. A true professional.',
        approved: true,
        createdAt: new Date(2023, 7, 1),
    },
    {
        id: '2',
        name: 'John Smith',
        role: 'Lead Developer, Creative Code Co.',
        message: 'Tfresh is a rare talent. He tackles complex coding challenges with ease and always brings fresh, innovative ideas to the table. I can\'t recommend him enough.',
        approved: true,
        createdAt: new Date(2023, 6, 20),
    }
];

export const mockInquiries: Inquiry[] = [
    {
        id: '1',
        name: 'Alice Johnson',
        email: 'alice@example.com',
        message: 'Hey! I saw your AI music visualizer and I\'m blown away. I have a potential collaboration idea I\'d love to discuss. Are you available for a quick chat next week?',
        receivedAt: new Date(2023, 11, 10, 10, 30),
        status: 'New',
        category: 'Collab'
    }
];
