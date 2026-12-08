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
  <section id="projects" className="py-16 lg:py-20 border-t border-border">
    <h2 className="text-3xl font-semibold">More projects</h2>
    <p className="mt-2 max-w-[62ch] text-muted-foreground">
      Client work is private. Visit my GitHub for open-source projects.
    </p>

    {groups.map((group) => (
      <div key={group.title} className="mt-10">
        <h3 className="text-lg font-semibold">{group.title}</h3>
        <ul className="mt-3 border-t border-border">
          {group.projects.map((project) => (
            <li key={project.title} className="py-6 last:border-b-0 border-b border-border">
              <h4 className="text-xl font-semibold font-sans tracking-tight">
                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary underline-offset-4 hover:underline"
                  >
                    {project.title}
                  </a>
                ) : (
                  project.title
                )}
              </h4>
              <p className="mt-2 max-w-[62ch]">{project.description}</p>
              {project.technologies && (
                <p className="mt-3 font-sans text-sm text-muted-foreground">{project.technologies.join(", ")}</p>
              )}
            </li>
          ))}
        </ul>
      </div>
    ))}
  </section>
);

export default Projects;
