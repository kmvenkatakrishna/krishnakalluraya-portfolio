import { useParams, useNavigate } from 'react-router-dom';
import { projects, ProjectData } from '@/data/projects';
import { Github, ExternalLink, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const project: ProjectData | undefined = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-4xl font-bold mb-4 text-gradient">Project Not Found</h1>
          <p className="mb-4 text-muted-foreground">The project you are looking for does not exist.</p>
          <Button onClick={() => navigate('/projects')}>Back to Projects</Button>
        </div>
      </div>
    );
  }

  return (
    <main className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <Button
            variant="ghost"
            onClick={() => navigate('/projects')}
            className="mb-8 text-primary hover:text-primary hover:bg-primary/10"
          >
            <ArrowLeft className="mr-2" size={16} />
            Back to Projects
          </Button>
          <div className="bg-card border border-border rounded-lg shadow-lg overflow-hidden mb-12 flex flex-col md:flex-row">
            <img
              src={project.image}
              alt={project.title}
              className="md:w-1/2 h-72 object-cover"
            />
            <div className="p-8 flex-1 flex flex-col">
              <h1 className="text-3xl md:text-4xl font-bold mb-4 text-gradient">{project.title}</h1>
              <p className="text-muted-foreground mb-6 text-lg">{project.longDescription}</p>
              {project.features && (
                <div className="mb-6">
                  <h2 className="text-xl font-semibold mb-2">Key Features:</h2>
                  <ul className="list-disc pl-6 space-y-1 text-base text-foreground">
                    {project.features.map((f, i) => (
                      <li key={i}>{f}</li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="mb-6">
                <h2 className="text-xl font-semibold mb-2">Tech Stack:</h2>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-muted text-foreground rounded-md text-sm font-mono border border-primary/20">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              {/* <div className="flex gap-4 mt-auto">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex-1">
                    <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                      <Github className="mr-2" size={18} /> Code
                    </Button>
                  </a>
                )}
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="flex-1">
                    <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90">
                      <ExternalLink className="mr-2" size={18} /> Demo
                    </Button>
                  </a>
                )}
              </div> */}
            </div>
          </div>
        </div>
      </main>
  );
};

export default ProjectDetail;
