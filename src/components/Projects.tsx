import { ArrowUpRight } from "lucide-react";
import Section from "@/components/Section";

type Project = {
  title: string;
  description: string;
  technologies?: string[];
  link?: string;
};

// Grouped by where the work came from. ATP, the ERP and the call center portal are under Selected work.
const groups: { title: string; projects: Project[] }[] = [
  {
    title: "Consultancy",
    projects: [
      {
        title: "E-Commerce Platform",
        description: "A fully featured e-commerce platform with administrative control over the platform, built for a client.",
      },
      {
        title: "HR Management Platform",
        description:
          "An internal HR platform to manage employees, their leaves, holidays, announcements and internal projects, with daily activity tracking. Redis holds user-management data.",
        technologies: ["Java", "Spring Boot", "React", "PostgreSQL", "Redis"],
      },
      {
        title: "SaaS EdTech Platform",
        description:
          "Multi-tenant SaaS platform designed for educational technology companies with authentication and authorization.",
        technologies: ["Spring Boot", "React", "MinIO", "Docker"],
      },
    ],
  },
  {
    title: "Solo and open source",
    projects: [
      {
        title: "E-Commerce Application",
        description:
          "Open-source e-commerce backend with product management, user management, order management, cart management, and order tracking.",
        technologies: ["Java", "Spring Boot", "PostgreSQL", "Spring Data JPA", "SpringDoc-OpenAPI"],
      },
      {
        title: "Restaurant Management System",
        description:
          "Comprehensive restaurant management system with bill printing capability for customers. Built with React for a seamless user experience.",
        technologies: ["React", "React Router", "React PDF"],
        link: "https://github.com/jahid114/restaurent_pos_frontend",
      },
    ],
  },
];

const Projects = () => (
  <Section id="projects" title="More projects" description="Client work is private. Visit my GitHub for open-source projects.">
    <div className="space-y-14">
      {groups.map((group) => (
        <div key={group.title} className="gap-x-12 md:grid md:grid-cols-[13rem_1fr]">
          <h3 className="font-display text-lg font-semibold">{group.title}</h3>
          <ul className="mt-4 border-t border-border md:mt-0">
            {group.projects.map((project) => {
              const body = (
                <>
                  <span className="flex items-start justify-between gap-4">
                    <span className="font-display text-xl font-semibold">{project.title}</span>
                    {project.link && (
                      <ArrowUpRight
                        className="mt-1.5 h-5 w-5 shrink-0 text-muted-foreground transition-colors group-hover:text-signal"
                        aria-hidden
                      />
                    )}
                  </span>
                  <span className="mt-2 block max-w-[62ch] text-muted-foreground text-pretty">{project.description}</span>
                  {project.technologies && (
                    <span className="mt-4 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="chip">
                          {tech}
                        </span>
                      ))}
                    </span>
                  )}
                </>
              );
              return (
                <li key={project.title} className="border-b border-border">
                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block py-7 transition-colors hover:bg-muted/50 md:-mx-4 md:px-4"
                    >
                      {body}
                      <span className="sr-only"> (opens GitHub)</span>
                    </a>
                  ) : (
                    <div className="py-7 md:-mx-4 md:px-4">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  </Section>
);

export default Projects;
