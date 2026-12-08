import Section from "@/components/Section";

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
    skills: ["PostgreSQL", "MySQL", "MongoDB", "ElasticSearch", "MinIO", "Redis"],
    note: "Redis: caching, user data in an HR platform, and proofs of concept.",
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
  <Section
    id="skills"
    title="Skills"
    description="Continuously expanding my skill set with focus on System Design and DevOps practices"
  >
    <dl className="border-t border-border">
      {skillCategories.map((category) => (
        <div key={category.title} className="gap-x-12 border-b border-border py-7 md:grid md:grid-cols-[13rem_1fr]">
          <dt className="font-display text-lg font-semibold">{category.title}</dt>
          <dd className="mt-3 md:mt-0">
            <ul className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <li key={skill} className="chip">
                  {skill}
                </li>
              ))}
            </ul>
            {category.note && <p className="mt-3 text-sm text-muted-foreground">{category.note}</p>}
          </dd>
        </div>
      ))}
    </dl>
  </Section>
);

export default Skills;
