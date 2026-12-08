import { ChevronDown } from "lucide-react";
import Section from "@/components/Section";

const experiences = [
  {
    company: "Digiden IT",
    role: "Senior Software Engineer (Consultant)",
    period: "January 2025 – Present",
    location: "Remote",
    highlights: [
      "Solution architect and project management consultant: gather client requirements and design the data and infrastructure architecture for VPS deployments",
      "Technical lead for a team of six engineers (3 frontend, 2 backend, 1 QA): break work into sprint-sized tasks, plan sprints and own delivery",
      "Architected the ATP Investment Platform: customer web (Next.js) and mobile (React Native) apps, an admin panel, long- and short-term investment models and a time-based profit calculation engine",
      "Architected an e-commerce platform with administrative control for a client, a construction ERP and an internal HR platform",
      "Built React and Spring Boot boilerplates with authentication, authorization and configuration, cutting project setup by 7-14 days",
      "Mentor interns, review pull requests and run deployments on Linux with nginx, Docker, Coolify and Dokploy",
    ],
    technologies: ["Java", "Spring Boot", "Next.js", "React", "React Native", "PostgreSQL", "Docker", "MinIO", "Coolify", "Dokploy"],
    current: true,
  },
  {
    company: "All Generation Tech",
    role: "Software Engineer",
    period: "November 2024 – Present",
    location: "Remote",
    highlights: [
      "Deliver enterprise solutions for two insurance clients, Intact Insurance and American National, on the Unqork platform with JavaScript and Nunjucks",
      "American National: sole application engineer on an MVP of the client's call center application, delivered in 3 weeks; the client then signed a new 3-month contract and later extended it by 4 months",
      "Designed the dynamic verification architecture, which adapts to any policy type, and fixed the Source of Funds and Beneficiary flows on the annuity onboarding application",
      "Mentor client developers through weekly office hours, merge meetings and peer reviews, and support QA with requirements",
      "Integrate third-party APIs and promote builds from Dev to QA",
      "Completed the InsureMo training program (4 learning paths, 30+ courses)",
    ],
    technologies: ["Unqork", "JavaScript", "Nunjucks", "Jira"],
    current: true,
  },
  {
    company: "NITEX Solutions Ltd",
    role: "Backend Engineer",
    period: "January 2024 – December 2024",
    location: "Dhaka, Bangladesh",
    highlights: [
      "Developed secure, scalable backends for in-house operations, B2B fashion brands and B2B suppliers",
      "Designed databases and APIs with seamless frontend integration",
      "Worked on CRM, Inventory Management, Supplier Platform and Trend Research Platform",
      "Used Elasticsearch for search and analytics on the Trend Research Platform",
      "Built dynamic filters with Spring Data JPA Specifications and generated email templates and reports with Thymeleaf",
      "Took ownership of sprint delivery for backend tasks",
    ],
    technologies: ["Java", "Spring Boot", "Spring Data JPA", "Spring Security", "PostgreSQL", "ElasticSearch", "Thymeleaf"],
    current: false,
  },
  {
    company: "NXGIT Ltd",
    role: "Trainee Software Engineer",
    period: "October 2022 – December 2022",
    location: "Chittagong, Bangladesh",
    highlights: [
      "Developed a Restaurant Management System for restaurant owners, covering both frontend and backend",
      "Designed the backend, including database design, API design, authentication and authorization",
    ],
    technologies: ["React", "Express", "Node.js"],
    current: false,
  },
  {
    company: "Safe AI Ltd",
    role: "Trainee Software Engineer",
    period: "October 2021 – December 2021",
    location: "Remote",
    highlights: [
      "Built a Mobile to Web cross-login feature using a QR code, covering server-side logic and the browser client",
      "Worked on REST APIs and backend-to-frontend integration, and built push notifications for a client application",
    ],
    technologies: ["Node.js", "Express", "Socket.io", "WebRTC"],
    current: false,
  },
];

type Job = (typeof experiences)[number];

const JobRow = ({ job }: { job: Job }) => (
  <li className="grid gap-x-12 gap-y-5 border-t border-border py-10 md:grid-cols-[13rem_1fr]">
    <div className="text-sm text-muted-foreground">
      <p className="font-medium text-foreground">{job.period}</p>
      <p className="mt-1">{job.location}</p>
      {job.current && (
        <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-border bg-card px-2.5 py-1 text-xs font-medium text-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />
          Current
        </p>
      )}
    </div>
    <div>
      <h3 className="font-display text-2xl font-semibold">{job.company}</h3>
      <p className="text-muted-foreground">{job.role}</p>
      <ul className="mt-5 max-w-[68ch] space-y-2.5">
        {job.highlights.map((item) => (
          <li
            key={item}
            className="relative pl-5 text-foreground/90 text-pretty before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-primary"
          >
            {item}
          </li>
        ))}
      </ul>
      <ul className="mt-6 flex flex-wrap gap-2">
        {job.technologies.map((tech) => (
          <li key={tech} className="chip">
            {tech}
          </li>
        ))}
      </ul>
    </div>
  </li>
);

const recent = experiences.slice(0, 3);
const earlier = experiences.slice(3);

const Experience = () => (
  <Section id="experience" title="Experience" description="A path of continuous growth and learning">
    <ol className="border-b border-border">
      {recent.map((job) => (
        <JobRow key={job.company + job.period} job={job} />
      ))}
    </ol>

    <details className="group">
      <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 py-4 font-medium text-muted-foreground transition-colors hover:text-foreground [&::-webkit-details-marker]:hidden">
        <ChevronDown className="h-4 w-4 transition-transform duration-200 group-open:rotate-180" aria-hidden />
        Earlier roles ({earlier.length})
      </summary>
      <ol className="border-b border-border">
        {earlier.map((job) => (
          <JobRow key={job.company + job.period} job={job} />
        ))}
      </ol>
    </details>
  </Section>
);

export default Experience;
