import { Briefcase, Calendar, MapPin, ArrowRight, Flag, Milestone } from "lucide-react";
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
  // Keep experiences in order: newest at top, oldest at bottom (journey started)
  const journeyExperiences = experiences;

  return (
    <section id="experience" className="py-24 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-chart-2/5 rounded-full blur-3xl" />
      
      {/* Decorative stars/destinations */}
      <div className="absolute top-20 left-[20%] w-2 h-2 bg-primary/40 rounded-full animate-pulse" />
      <div className="absolute top-32 right-[25%] w-1.5 h-1.5 bg-chart-2/50 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
      <div className="absolute top-48 left-[35%] w-1 h-1 bg-primary/30 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 text-sm font-mono text-primary bg-primary/10 rounded-full border border-primary/20 mb-4">
            <Briefcase className="w-3 h-3" />
            Experience
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mt-2">
            Professional <span className="gradient-text">Journey</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            A path of continuous growth and learning
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Future destination indicator */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 via-chart-2/10 to-transparent rounded-full blur-xl animate-pulse" />
              <div className="relative flex items-center gap-3 px-6 py-3 bg-card border border-primary/30 rounded-full">
                <div className="w-3 h-3 bg-primary rounded-full animate-pulse" />
                <span className="text-sm font-medium text-foreground">Future Goals</span>
                <ArrowRight className="w-4 h-4 text-primary" />
              </div>
            </div>
          </div>

          {/* Journey Path */}
          <div className="relative">
            {/* Winding path SVG */}
            <svg 
              className="absolute left-1/2 -translate-x-1/2 top-0 h-full w-32 md:w-48" 
              preserveAspectRatio="none"
              viewBox="0 0 100 100"
              style={{ height: `${journeyExperiences.length * 280}px` }}
            >
              <defs>
                <linearGradient id="pathGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.8" />
                  <stop offset="50%" stopColor="hsl(var(--chart-2))" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.2" />
                </linearGradient>
              </defs>
              <path
                d="M 50 0 
                   Q 80 10, 50 20 
                   Q 20 30, 50 40 
                   Q 80 50, 50 60 
                   Q 20 70, 50 80 
                   Q 80 90, 50 100"
                fill="none"
                stroke="url(#pathGradient)"
                strokeWidth="2"
                strokeDasharray="4 2"
                className="opacity-60"
              />
            </svg>

            {/* Experience milestones */}
            {journeyExperiences.map((exp, index) => {
              const isLeft = index % 2 === 0;
              const isFirst = index === 0; // Most recent (current)
              
              return (
                <div
                  key={index}
                  className="relative flex items-center mb-8 last:mb-0"
                >
                  {/* Left content */}
                  <div className={`w-1/2 pr-8 md:pr-16 ${isLeft ? '' : 'invisible'}`}>
                    {isLeft && (
                      <Card className={`p-5 bg-card border-border hover:border-primary/50 transition-all duration-300 card-lift glow-border ml-auto max-w-md ${exp.current ? 'ring-1 ring-primary/20' : ''}`}>
                        <ExperienceCard exp={exp} />
                      </Card>
                    )}
                  </div>

                  {/* Center milestone marker */}
                  <div className="absolute left-1/2 -translate-x-1/2 z-10">
                    <div className={`relative ${isFirst ? 'scale-110' : ''}`}>
                      {/* Glow effect for current positions */}
                      {exp.current && (
                        <div className="absolute -inset-3 bg-primary/20 rounded-full blur-md animate-pulse" />
                      )}
                      
                      {/* Milestone circle */}
                      <div className={`
                        relative w-10 h-10 rounded-full border-4 border-background 
                        flex items-center justify-center
                        ${exp.current ? 'bg-primary shadow-lg shadow-primary/30' : 'bg-card border-primary/30'}
                        transition-all duration-300 hover:scale-110
                      `}>
                        {exp.current ? (
                          <Flag className="w-4 h-4 text-primary-foreground" />
                        ) : (
                          <div className="w-3 h-3 rounded-full bg-chart-2/60" />
                        )}
                      </div>

                      {/* Year label */}
                      <div className={`absolute ${isLeft ? '-right-16 md:-right-20' : '-left-16 md:-left-20'} top-1/2 -translate-y-1/2`}>
                        <span className="text-xs font-mono text-muted-foreground whitespace-nowrap">
                          {exp.period.split(' – ')[0].split(' ')[1] || exp.period.split(' – ')[0]}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right content */}
                  <div className={`w-1/2 pl-8 md:pl-16 ${!isLeft ? '' : 'invisible'}`}>
                    {!isLeft && (
                      <Card className={`p-5 bg-card border-border hover:border-primary/50 transition-all duration-300 card-lift glow-border max-w-md ${exp.current ? 'ring-1 ring-primary/20' : ''}`}>
                        <ExperienceCard exp={exp} />
                      </Card>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Journey start indicator */}
            <div className="flex justify-center mt-8">
              <div className="flex items-center gap-2 px-4 py-2 bg-muted/50 rounded-full border border-border">
                <Milestone className="w-4 h-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Journey Started</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Extracted card component for cleaner code
const ExperienceCard = ({ exp }: { exp: typeof experiences[0] }) => (
  <>
    {exp.current && (
      <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium text-primary bg-primary/10 rounded-full mb-3">
        Current
      </span>
    )}
    
    <div className="mb-3">
      <h3 className="font-semibold text-base text-foreground">{exp.role}</h3>
      <p className="text-primary font-medium text-sm">{exp.company}</p>
    </div>

    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground mb-3">
      <div className="flex items-center gap-1">
        <Calendar className="w-3 h-3 text-primary/70" />
        <span>{exp.period}</span>
      </div>
      <div className="flex items-center gap-1">
        <MapPin className="w-3 h-3 text-primary/70" />
        <span>{exp.location}</span>
      </div>
    </div>

    <ul className="space-y-1.5 mb-3">
      {exp.highlights.slice(0, 2).map((highlight, i) => (
        <li key={i} className="text-xs text-muted-foreground flex items-start gap-2">
          <span className="w-1 h-1 rounded-full bg-primary mt-1.5 flex-shrink-0" />
          {highlight}
        </li>
      ))}
    </ul>

    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-border">
      {exp.technologies.slice(0, 4).map((tech, i) => (
        <Badge key={i} variant="secondary" className="text-[10px] px-2 py-0 bg-primary/10 text-primary border-0 hover:bg-primary/20">
          {tech}
        </Badge>
      ))}
      {exp.technologies.length > 4 && (
        <Badge variant="secondary" className="text-[10px] px-2 py-0 bg-muted text-muted-foreground border-0">
          +{exp.technologies.length - 4}
        </Badge>
      )}
    </div>
  </>
);

export default Experience;
