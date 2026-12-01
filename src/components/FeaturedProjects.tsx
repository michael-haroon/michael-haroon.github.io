import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import fm from 'front-matter';
import { ArrowRight, ExternalLink, Github } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

type Project = {
  title?: string;
  description?: string;
  category?: string;
  technologies?: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  order?: number;
  image?: string;
  blogSlug?: string;
  slug: string;
};

const MAX_PROJECTS = 3;

const FeaturedProjects = () => {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    const files = import.meta.glob('../projects/*.md', { query: '?raw', import: 'default' });
    Promise.all(
      Object.entries(files).map(async ([filePath, loader]) => {
        const parsed = fm(await (loader as () => Promise<string>)());
        return {
          ...(parsed.attributes as Partial<Project>),
          slug: filePath.split('/').pop()!.replace('.md', ''),
        } as Project;
      })
    ).then((loaded) => {
      const featured = loaded.filter((p) => p.featured);
      featured.sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity));
      setProjects(featured.slice(0, MAX_PROJECTS));
    });
  }, []);

  if (projects.length === 0) return null;

  return (
    <section className="container mx-auto px-4 pt-12">
      <div className="flex items-baseline justify-between mb-6">
        <h2 className="text-2xl font-bold">Featured Projects</h2>
        <Link to="/projects" className="text-sm text-muted-foreground hover:text-primary inline-flex items-center">
          All projects <ArrowRight className="h-3 w-3 ml-1" />
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <Card key={project.slug} className="group hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col">
            {project.image && (
              <div className="aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            )}
            <CardHeader className="pb-3">
              {project.category && (
                <Badge variant="secondary" className="text-xs w-fit mb-1">{project.category}</Badge>
              )}
              <CardTitle className="text-lg line-clamp-2 group-hover:text-primary transition-colors">
                {project.title}
              </CardTitle>
              <CardDescription className="line-clamp-3">{project.description}</CardDescription>
            </CardHeader>
            <CardContent className="pt-0 flex flex-col gap-3 flex-1 justify-end">
              {project.technologies && project.technologies.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="outline" className="text-xs">{tech}</Badge>
                  ))}
                </div>
              )}
              <div className="flex items-center gap-2 flex-wrap">
                {project.githubUrl && (
                  <Button variant="outline" size="sm" asChild>
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="h-3 w-3 mr-1" /> GitHub
                    </a>
                  </Button>
                )}
                {project.liveUrl && (
                  <Button variant="outline" size="sm" asChild>
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-3 w-3 mr-1" /> Live
                    </a>
                  </Button>
                )}
                {project.blogSlug && (
                  <Button variant="ghost" size="sm" className="ml-auto group-hover:text-primary" asChild>
                    <Link to={`/blog/${project.blogSlug}`}>
                      Blog Post <ArrowRight className="h-3 w-3 ml-1" />
                    </Link>
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default FeaturedProjects;
