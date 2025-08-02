

import { ProjectCard } from '@/components/project-card';
import { collection, getDocs } from 'firebase/firestore';
import db from '@/lib/firebase-admin';
import type { Project } from '@/types';

async function getProjects(): Promise<Project[]> {
    // If the admin SDK isn't configured, return an empty array to avoid crashing.
    if (!db) {
        return [];
    }
    try {
        const projectsCol = collection(db, 'projects');
        const projectSnapshot = await getDocs(projectsCol);
        return projectSnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
        } as Project));
    } catch (error) {
        console.error("Could not fetch projects, likely due to missing Firebase Admin credentials:", error);
        return [];
    }
}


export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <header className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-6xl font-bold text-primary">
          My Work
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Here's a selection of projects I'm proud of. Each one represents a
          unique challenge and a learning opportunity.
        </p>
      </header>
      <main>
        {projects.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 text-muted-foreground bg-card rounded-lg">
            <p className="text-lg">My project portfolio is currently empty.</p>
            <p>Check back soon to see what I've been building!</p>
          </div>
        )}
      </main>
    </div>
  );
}
