const skillCategories = [
  {
    title: "Backend",
    skills: [
      "Java",
      "Spring Boot",
      "Spring Security (JWT)",
      "Spring Data JPA",
      "SpringDoc OpenAPI",
      "Thymeleaf",
      "Node.js",
      "Express",
      "NestJS",
      "Socket.io",
      "WebRTC",
      "Python (FastAPI)",
    ],
  },
  {
    title: "Frontend & Mobile",
    skills: [
      "React",
      "Next.js",
      "React Native",
      "TypeScript",
      "JavaScript",
      "Redux & RTK Query",
      "React Router",
      "React Hook Form",
      "Tailwind CSS",
    ],
  },
  {
    title: "Data & Storage",
    skills: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "ElasticSearch",
      "MinIO",
      "Redis (caching, user data in an HR platform, proofs of concept)",
    ],
  },
  {
    title: "Infrastructure & Delivery",
    skills: ["Linux", "Docker", "nginx", "Coolify", "Dokploy", "CI/CD", "Git", "GitHub", "Bitbucket", "Jira", "Postman"],
  },
  {
    title: "Architecture & Leadership",
    skills: [
      "REST API design",
      "Database design",
      "Solution architecture",
      "Requirements gathering",
      "Sprint planning",
      "Code review",
      "Mentoring",
    ],
  },
  {
    title: "Platforms",
    skills: ["Unqork", "InsureMo (training completed)"],
  },
];

const Skills = () => (
  <section id="skills" className="py-16 lg:py-20 border-t border-border">
    <h2 className="text-3xl font-semibold">Skills</h2>
    <p className="mt-2 max-w-[62ch] text-muted-foreground">
      Continuously expanding my skill set with focus on System Design and DevOps practices
    </p>
    <dl className="mt-10 border-t border-border">
      {skillCategories.map((category) => (
        <div key={category.title} className="py-5 last:border-b-0 border-b border-border sm:grid sm:grid-cols-[12rem_1fr] sm:gap-6">
          <dt className="font-sans font-semibold">{category.title}</dt>
          <dd className="mt-1 sm:mt-0">{category.skills.join(", ")}</dd>
        </div>
      ))}
    </dl>
  </section>
);

export default Skills;
