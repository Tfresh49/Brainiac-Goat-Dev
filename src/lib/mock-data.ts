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
        content: 'Full markdown content here...',
        image: 'https://i.ibb.co/sKxT1F1/domenico-loia-h-GV2-Tf-Oh0ns-unsplash.jpg',
        imageHint: 'ai robot illustration',
        publishedAt: new Date(2023, 11, 5).toISOString(),
        tags: ['AI', 'Genkit', 'Next.js', 'Web Development'],
        stats: { likes: 500, views: 8000, comments: 22 },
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
