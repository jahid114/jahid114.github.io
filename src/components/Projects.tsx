import { ExternalLink, Github, Folder, Star, GitFork } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "E-Commerce Application",
    description:
      "Full-featured e-commerce backend platform with product management, user management, order management, cart management, and order tracking.",
    technologies: ["Java", "Spring Boot", "PostgreSQL", "Spring Data JPA", "SpringDoc-OpenAPI"],
    github: "https://github.com/jahid114",
    featured: true,
    gradient: "from-primary/20 to-chart-2/20",
  },
  {
    title: "Restaurant Management System",
    description:
      "Comprehensive restaurant management system with bill printing capability for customers. Built with React for a seamless user experience.",
    technologies: ["React", "React Router", "React PDF"],
    github: "https://github.com/jahid114",
    featured: true,
    gradient: "from-chart-2/20 to-primary/20",
  },
  {
    title: "HR Management Platform",
    description:
      "Enterprise HR platform for managing employees, attendance, leave management, and organizational hierarchy.",
    technologies: ["Java", "Spring Boot", "React", "PostgreSQL"],
    github: "https://github.com/jahid114",
    featured: false,
  },
  {
    title: "SaaS EdTech Platform",
    description:
      "Multi-tenant SaaS platform designed for educational technology companies with authentication and authorization.",
    technologies: ["Spring Boot", "React", "MinIO", "Docker"],
    github: "https://github.com/jahid114",
    featured: false,
  },
  {
    title: "Construction ERP System",
    description:
      "ERP system for construction companies covering project management, work management, and resource allocation.",
    technologies: ["Java", "Spring Boot", "React", "PostgreSQL"],
    github: "https://github.com/jahid114",
    featured: false,
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-chart-2/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 text-sm font-mono text-primary bg-primary/10 rounded-full border border-primary/20 mb-4">
            <Folder className="w-3 h-3" />
            Projects
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mt-2">
            Featured <span className="gradient-text">Work</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            A selection of projects I've built. Visit my GitHub for more open-source contributions.
          </p>
        </div>

        {/* Featured Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-12 max-w-5xl mx-auto">
          {projects
            .filter((p) => p.featured)
            .map((project, index) => (
              <Card
                key={index}
                className={`p-6 md:p-8 bg-gradient-to-br ${project.gradient} border-border hover:border-primary/50 transition-all duration-300 card-lift glow-border group relative overflow-hidden`}
              >
                {/* Decorative corner */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary/10 to-transparent" />
                
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4 md:mb-6">
                    <div className="p-3 md:p-4 bg-background/80 backdrop-blur-sm rounded-xl md:rounded-2xl border border-border group-hover:border-primary/30 transition-colors">
                      <Folder className="w-6 h-6 md:w-8 md:h-8 text-primary" />
                    </div>
                    <div className="flex gap-3">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-full bg-background/80 text-muted-foreground hover:text-primary hover:bg-background transition-all"
                        aria-label="GitHub"
                      >
                        <Github className="w-5 h-5" />
                      </a>
                    </div>
                  </div>

                  <h3 className="font-bold text-lg md:text-xl text-foreground mb-2 md:mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-4 md:mb-6">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, i) => (
                      <Badge key={i} className="bg-background/80 text-foreground border border-border hover:border-primary/50 hover:bg-primary/10">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
        </div>

        {/* Other Projects */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 max-w-5xl mx-auto mb-12">
          {projects
            .filter((p) => !p.featured)
            .map((project, index) => (
              <Card
                key={index}
                className="p-4 md:p-6 bg-card border-border hover:border-primary/50 transition-all duration-300 card-lift glow-border group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                    <Folder className="w-5 h-5 text-primary" />
                  </div>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                </div>
                <h3 className="font-semibold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 3).map((tech, i) => (
                    <span key={i} className="text-xs text-primary/80 bg-primary/10 px-2 py-0.5 rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
              </Card>
            ))}
        </div>

        {/* GitHub CTA */}
        <div className="text-center">
          <Button
            size="lg"
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-8 py-6 text-base transition-all duration-300 hover:scale-105"
            asChild
          >
            <a
              href="https://github.com/jahid114"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="w-5 h-5 mr-2" />
              View More on GitHub
              <ExternalLink className="w-4 h-4 ml-2" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
