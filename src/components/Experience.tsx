import { Briefcase, Calendar, MapPin } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const experiences = [
  {
    company: "All Generation Tech",
    role: "Software Engineer",
    period: "November 2024 – Present",
    location: "Remote",
    highlights: [
      "Developing full-stack web applications using Unqork platform and Raw JavaScript",
      "Designing Enterprise Solutions for Intact Insurance and American Life Insurance USA",
      "Mentoring junior engineers and conducting knowledge transfer sessions",
      "Integrating third-party APIs for enhanced system interoperability",
    ],
    technologies: ["JavaScript", "Unqork", "Nunjucks", "Jira"],
    current: true,
  },
  {
    company: "Digiden IT",
    role: "Software Engineer (Part Time)",
    period: "January 2025 – Present",
    location: "Remote",
    highlights: [
      "Architecting Java Spring Boot & React applications for client requirements",
      "Built boilerplates reducing project setup time by 7-14 days",
      "Delivered HR platform, SaaS EdTech, and ERP for construction company",
      "Managing DevOps with Linux, Docker, and Coolify for deployments",
    ],
    technologies: ["Java", "Spring Boot", "React", "Docker", "MinIO", "Coolify"],
    current: true,
  },
  {
    company: "NITEX Solutions Ltd",
    role: "Backend Engineer",
    period: "January 2024 – December 2024",
    location: "Dhaka, Bangladesh",
    highlights: [
      "Developed secure, scalable backend applications for B2B fashion brands",
      "Designed databases and APIs with seamless frontend integration",
      "Worked on CRM, Inventory Management, and Trend Research Platform",
      "Leveraged Elasticsearch for optimized search capabilities",
    ],
    technologies: ["Java", "Spring Boot", "PostgreSQL", "ElasticSearch", "Thymeleaf"],
    current: false,
  },
  {
    company: "NXGIT Ltd",
    role: "Trainee Software Engineer",
    period: "October 2022 – December 2022",
    location: "Chittagong, Bangladesh",
    highlights: [
      "Supported API integration with cross-functional teams",
      "Designed dynamic filters using Spring Data JPA Specification",
      "Generated email templates and reports using Thymeleaf",
    ],
    technologies: ["Java", "Spring Data JPA", "Thymeleaf", "Elasticsearch"],
    current: false,
  },
  {
    company: "Safe AI Ltd",
    role: "Trainee Software Engineer",
    period: "October 2021 – December 2021",
    location: "Remote",
    highlights: [
      "Developed Restaurant Management System (frontend & backend)",
      "Architected backend including database design and authentication",
    ],
    technologies: ["React", "Express", "Node.js"],
    current: false,
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-chart-2/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 text-sm font-mono text-primary bg-primary/10 rounded-full border border-primary/20 mb-4">
            <Briefcase className="w-3 h-3" />
            Experience
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mt-2">
            Professional <span className="gradient-text">Journey</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line with gradient */}
            <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-chart-2 to-primary/20" />

            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row gap-8 mb-12 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline Dot */}
                <div className={`absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-4 border-background ${exp.current ? 'bg-primary animate-pulse-glow' : 'bg-chart-2'}`} />

                {/* Content */}
                <div className="ml-12 md:ml-0 md:w-1/2 md:px-8">
                  <Card className={`p-6 bg-card border-border hover:border-primary/50 transition-all duration-300 card-lift glow-border ${exp.current ? 'ring-1 ring-primary/20' : ''}`}>
                    {exp.current && (
                      <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium text-primary bg-primary/10 rounded-full mb-3">
                        Current
                      </span>
                    )}
                    
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-lg text-foreground">{exp.role}</h3>
                        <p className="text-primary font-medium">{exp.company}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-primary/70" />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-primary/70" />
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    <ul className="space-y-2 mb-4">
                      {exp.highlights.map((highlight, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          {highlight}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 pt-2 border-t border-border">
                      {exp.technologies.map((tech, i) => (
                        <Badge key={i} variant="secondary" className="text-xs bg-primary/10 text-primary border-0 hover:bg-primary/20">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </Card>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block md:w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
