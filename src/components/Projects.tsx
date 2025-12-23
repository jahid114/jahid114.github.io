import { ExternalLink, Github, Folder } from "lucide-react";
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
  },
  {
    title: "Restaurant Management System",
    description:
      "Comprehensive restaurant management system with bill printing capability for customers. Built with React for a seamless user experience.",
    technologies: ["React", "React Router", "React PDF"],
    github: "https://github.com/jahid114",
    featured: true,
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
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-primary font-mono text-sm">Projects</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-2">
            Featured Work
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            A selection of projects I've built. Visit my GitHub for more open-source contributions.
          </p>
        </div>

        {/* Featured Projects */}
        <div className="grid md:grid-cols-2 gap-8 mb-12 max-w-5xl mx-auto">
          {projects
            .filter((p) => p.featured)
            .map((project, index) => (
              <Card
                key={index}
                className="p-6 bg-card border-border hover:border-primary/50 transition-all duration-300 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Folder className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                      aria-label="GitHub"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                  </div>
                </div>

                <h3 className="font-semibold text-xl text-foreground mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, i) => (
                    <Badge key={i} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </Card>
            ))}
        </div>

        {/* Other Projects */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
          {projects
            .filter((p) => !p.featured)
            .map((project, index) => (
              <Card
                key={index}
                className="p-5 bg-card border-border hover:border-primary/50 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-3">
                  <Folder className="w-5 h-5 text-primary" />
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                </div>
                <h3 className="font-medium text-foreground mb-2">{project.title}</h3>
                <p className="text-muted-foreground text-xs mb-3 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1">
                  {project.technologies.slice(0, 3).map((tech, i) => (
                    <span key={i} className="text-xs text-muted-foreground">
                      {tech}
                      {i < 2 && " •"}
                    </span>
                  ))}
                </div>
              </Card>
            ))}
        </div>

        {/* GitHub CTA */}
        <div className="text-center">
          <Button
            variant="outline"
            size="lg"
            className="border-border hover:bg-accent"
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
