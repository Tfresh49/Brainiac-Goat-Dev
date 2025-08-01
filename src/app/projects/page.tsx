import { ProjectCard } from '@/components/project-card';
import { projects } from '@/lib/data';

export default function ProjectsPage() {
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
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>
      </main>
    </div>
  );
}
