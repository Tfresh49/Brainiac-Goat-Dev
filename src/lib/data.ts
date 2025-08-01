import type { Project, Track, NavItem, BlogPost } from '@/types';
import { Github, Home, Mail, Music, Rss, Twitter, Code } from 'lucide-react';

export const navItems: NavItem[] = [
  {
    title: 'Home',
    href: '/',
    icon: 'Home',
  },
  {
    title: 'Projects',
    href: '/projects',
    icon: 'Code',
  },
  {
    title: 'Music',
    href: '/music',
    icon: 'Music',
  },
  {
    title: 'Blog',
    href: '/blog',
    icon: 'Rss',
  },
  {
    title: 'Contact',
    href: '/contact',
    icon: 'Send',
  },
];

export const projects: Project[] = [
  {
    title: 'E-commerce Platform',
    description: 'A full-stack e-commerce solution with a custom CMS, product management, and Stripe integration for payments.',
    image: 'https://placehold.co/600x400.png',
    imageHint: 'online store',
    livePreviewUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    tags: ['Next.js', 'TypeScript', 'Stripe', 'PostgreSQL'],
  },
  {
    title: 'Real-time Chat App',
    description: 'A WebSocket-based chat application allowing for instant messaging, group chats, and user presence indicators.',
    image: 'https://placehold.co/600x400.png',
    imageHint: 'chat application',
    livePreviewUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    tags: ['React', 'Node.js', 'Socket.IO', 'MongoDB'],
  },
  {
    title: 'Data Visualization Dashboard',
    description: 'An analytics dashboard that visualizes complex datasets with interactive charts and graphs using D3.js.',
    image: 'https://placehold.co/600x400.png',
    imageHint: 'data dashboard',
    livePreviewUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    tags: ['Vue.js', 'D3.js', 'Tailwind CSS'],
  },
  {
    title: 'Portfolio Website',
    description: 'A personal portfolio site (this one!) built to be fast, responsive, and showcase my work as a developer.',
    image: 'https://placehold.co/600x400.png',
    imageHint: 'developer portfolio',
    livePreviewUrl: '/',
    githubUrl: 'https://github.com',
    tags: ['Next.js', 'GenAI', 'Tailwind CSS'],
  },
];

export const tracks: Track[] = [
  {
    title: 'Cosmic Drift',
    artist: 'Tfresh',
    cover: 'https://placehold.co/300x300.png',
    coverHint: 'album cover',
    audioSrc: '/audio/cosmic-drift.mp3',
  },
  {
    title: 'Neon Skyline',
    artist: 'Tfresh',
    cover: 'https://placehold.co/300x300.png',
    coverHint: 'synthwave art',
    audioSrc: '/audio/neon-skyline.mp3',
  },
  {
    title: 'Midnight Haze',
    artist: 'Tfresh',
    cover: 'https://placehold.co/300x300.png',
    coverHint: 'lofi beats',
    audioSrc: '/audio/midnight-haze.mp3',
  },
];

export const inquiries = [
  {
    id: '1',
    name: 'Jane Doe',
    email: 'jane.doe@example.com',
    message: 'Interested in collaborating on a project. Your work is impressive!',
    receivedAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
    status: 'New',
  },
  {
    id: '2',
    name: 'John Smith',
    email: 'john.smith@example.com',
    message: 'I have a question about your music production setup. Could you share some details?',
    receivedAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
    status: 'Read',
  },
  {
    id: '3',
    name: 'Emily White',
    email: 'emily.white@example.com',
    message: 'Great portfolio! I would love to connect and discuss potential opportunities.',
    receivedAt: new Date(Date.now() - 1000 * 60 * 60 * 72),
    status: 'Archived',
  },
];


export const blogPosts: BlogPost[] = [
  {
    id: '1',
    slug: 'mastering-react-hooks',
    title: 'Mastering React Hooks: A Deep Dive',
    excerpt: 'Unlock the full potential of React by mastering hooks. This guide covers everything from useState to custom hooks.',
    content: `## Understanding the Power of Hooks

React Hooks, introduced in React 16.8, revolutionized how we write components. They let you use state and other React features without writing a class. This means more readable and reusable code.

### The Essentials: useState and useEffect

**useState** is the most fundamental hook. It allows you to add state to functional components.

\`\`\`javascript
const [count, setCount] = useState(0);
\`\`\`

**useEffect** lets you perform side effects in functional components. It's a close replacement for \`componentDidMount\`, \`componentDidUpdate\`, and \`componentWillUnmount\`.

\`\`\`javascript
useEffect(() => {
  document.title = \`You clicked \${count} times\`;
}, [count]); // Only re-run the effect if count changes
\`\`\`
`,
    image: 'https://placehold.co/600x400.png',
    imageHint: 'react code',
    publishedAt: new Date('2024-05-15'),
    tags: ['React', 'JavaScript', 'Web Dev'],
    stats: {
      likes: 120,
      views: 1500,
      comments: 25,
    },
  },
  {
    id: '2',
    slug: 'the-art-of-sound-design',
    title: 'The Art of Sound Design in Music Production',
    excerpt: 'Explore the creative process behind crafting unique sounds and textures that make a track stand out.',
    content: `## From Silence to Sound

Sound design is the bedrock of modern music production. It's about creating the sonic palette that defines your track's identity.

### Synthesis and Sampling

The two main pillars of sound design are synthesis and sampling. **Synthesis** involves creating sounds from scratch using oscillators and modulators. Think of iconic synthesizers like the Moog or Serum.

**Sampling**, on the other hand, is the art of taking a piece of existing audio and repurposing it. This could be a drum break, a vocal snippet, or an ambient texture.

The magic happens when you combine these techniques, processing samples with synthesis-like tools to create something entirely new.
`,
    image: 'https://placehold.co/600x400.png',
    imageHint: 'music production software',
    publishedAt: new Date('2024-04-22'),
    tags: ['Music Production', 'Sound Design', 'Creative'],
    stats: {
      likes: 250,
      views: 3200,
      comments: 40,
    },
  },
  {
    id: '3',
    slug: 'building-with-gen-ai',
    title: 'Building Next-Gen Apps with Generative AI',
    excerpt: 'A look into how Generative AI is changing the developer landscape and how you can start integrating it into your projects.',
    content: `## The AI Revolution in Development

Generative AI is not just a buzzword; it's a paradigm shift. For developers, it opens up new frontiers for creating intelligent, dynamic, and personalized applications.

### Practical Applications

- **AI-Powered Chatbots:** Like the one on this site, chatbots can provide instant, human-like support.
- **Content Generation:** Automatically generate blog posts, product descriptions, or even code snippets.
- **Image Creation:** Create unique visuals and assets for your applications on the fly.

Getting started is easier than you think. APIs from providers like Google (Gemini) or OpenAI allow you to tap into powerful models with just a few lines of code.
`,
    image: 'https://placehold.co/600x400.png',
    imageHint: 'artificial intelligence brain',
    publishedAt: new Date('2024-03-10'),
    tags: ['GenAI', 'Next.js', 'Future Tech'],
    stats: {
      likes: 300,
      views: 5100,
      comments: 65,
    },
  },
  {
    id: '4',
    slug: 'navigating-the-creator-economy',
    title: 'Navigating the Creator Economy',
    excerpt: 'Tips and strategies for creatives looking to build a brand and monetize their passion in the digital age.',
    content: `## Your Passion, Your Business

The creator economy has empowered individuals to turn their passions into sustainable careers. Whether you're a musician, developer, or artist, building an audience is key.

### Core Strategies

1.  **Consistency:** Regularly share your work and your process.
2.  **Authenticity:** Be yourself. People connect with genuine personalities.
3.  **Community:** Engage with your audience. Build a community, not just a following.
4.  **Diversify:** Explore multiple platforms and income streams, from ad revenue and sponsorships to selling your own products.

It's a marathon, not a sprint. But with dedication, you can build a rewarding career around what you love.
`,
    image: 'https://placehold.co/600x400.png',
    imageHint: 'social media icons',
    publishedAt: new Date('2024-02-18'),
    tags: ['Creator Economy', 'Branding', 'Social Media'],
    stats: {
      likes: 180,
      views: 2200,
      comments: 30,
    },
  },
];
