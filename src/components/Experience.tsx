import { Briefcase, Calendar, MapPin, ArrowRight, Rocket } from "lucide-react";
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
  const journeyExperiences = experiences;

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
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            A path of continuous growth and learning
          </p>
        </div>

        {/* Journey Path - Cards as stations */}
        <div className="max-w-4xl mx-auto relative">
          {/* Future destination at top */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 via-chart-2/10 to-transparent rounded-full blur-xl animate-pulse" />
              <div className="relative flex items-center gap-3 px-6 py-3 bg-card border border-primary/30 rounded-full">
                <Rocket className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-foreground">Future Goals</span>
                <ArrowRight className="w-4 h-4 text-primary" />
              </div>
            </div>
          </div>

          {/* Connecting line from future to first card */}
          <div className="flex justify-center">
            <div className="w-0.5 h-8 bg-gradient-to-b from-primary/60 to-primary/30" />
          </div>

          {/* Experience cards as path stations */}
          <div className="space-y-0">
            {journeyExperiences.map((exp, index) => {
              const isLast = index === journeyExperiences.length - 1;
              
              return (
                <div key={index} className="relative">
                  {/* Card with path entering and exiting */}
                  <div className="relative">
                    {/* Left path entry decoration */}
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-8 md:w-16 h-0.5 bg-gradient-to-r from-transparent via-primary/40 to-primary/60" />
                    
                    {/* Right path exit decoration */}
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-8 md:w-16 h-0.5 bg-gradient-to-l from-transparent via-chart-2/40 to-chart-2/60" />
                    
                    {/* Main card - the path goes through it */}
                    <Card className={`
                      relative mx-8 md:mx-16 p-6 
                      bg-card border-2 
                      ${exp.current 
                        ? 'border-primary/50 shadow-lg shadow-primary/10' 
                        : 'border-border hover:border-primary/30'
                      }
                      transition-all duration-300 hover:scale-[1.02]
                      before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:-translate-x-full
                      before:w-2 before:h-2 before:rounded-full before:bg-primary/60
                      after:absolute after:right-0 after:top-1/2 after:-translate-y-1/2 after:translate-x-full
                      after:w-2 after:h-2 after:rounded-full after:bg-chart-2/60
                    `}>
                      {/* Glowing path indicator on card edges */}
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary/60 via-primary/30 to-chart-2/60 rounded-l" />
                      <div className="absolute right-0 top-0 bottom-0 w-1 bg-gradient-to-b from-chart-2/60 via-chart-2/30 to-primary/60 rounded-r" />
                      
                      {/* Card content */}
                      <div className="pl-4">
                        <ExperienceCard exp={exp} />
                      </div>
                    </Card>
                  </div>

                  {/* Connecting path to next card */}
                  {!isLast && (
                    <div className="flex justify-center py-2">
                      <div className="relative">
                        {/* Vertical connecting line */}
                        <div className="w-0.5 h-10 bg-gradient-to-b from-primary/40 via-chart-2/50 to-primary/40" />
                        
                        {/* Decorative dots along the path */}
                        <div className="absolute left-1/2 top-1/4 -translate-x-1/2 w-1 h-1 rounded-full bg-primary/50" />
                        <div className="absolute left-1/2 top-3/4 -translate-x-1/2 w-1 h-1 rounded-full bg-chart-2/50" />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Journey start indicator */}
          <div className="flex justify-center mt-4">
            <div className="w-0.5 h-8 bg-gradient-to-b from-primary/30 to-transparent" />
          </div>
          <div className="flex justify-center">
            <div className="flex items-center gap-2 px-4 py-2 bg-muted/50 rounded-full border border-border">
              <div className="w-2 h-2 rounded-full bg-chart-2/60" />
              <span className="text-xs text-muted-foreground">Journey Started</span>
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
    <div className="flex items-center gap-3 mb-3">
      {exp.current && (
        <span className="inline-flex items-center px-2.5 py-1 text-xs font-medium text-primary bg-primary/10 rounded-full border border-primary/20">
          <span className="w-1.5 h-1.5 rounded-full bg-primary mr-1.5 animate-pulse" />
          Current
        </span>
      )}
    </div>
    
    <div className="mb-3">
      <h3 className="font-semibold text-lg text-foreground">{exp.role}</h3>
      <p className="text-primary font-medium">{exp.company}</p>
    </div>

    <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-3">
      <div className="flex items-center gap-1.5">
        <Calendar className="w-3.5 h-3.5 text-primary/70" />
        <span>{exp.period}</span>
      </div>
      <div className="flex items-center gap-1.5">
        <MapPin className="w-3.5 h-3.5 text-primary/70" />
        <span>{exp.location}</span>
      </div>
    </div>

    <ul className="space-y-2 mb-4">
      {exp.highlights.slice(0, 2).map((highlight, i) => (
        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
          {highlight}
        </li>
      ))}
    </ul>

    <div className="flex flex-wrap gap-2 pt-3 border-t border-border">
      {exp.technologies.slice(0, 5).map((tech, i) => (
        <Badge key={i} variant="secondary" className="text-xs px-2.5 py-0.5 bg-primary/10 text-primary border-0 hover:bg-primary/20">
          {tech}
        </Badge>
      ))}
      {exp.technologies.length > 5 && (
        <Badge variant="secondary" className="text-xs px-2.5 py-0.5 bg-muted text-muted-foreground border-0">
          +{exp.technologies.length - 5}
        </Badge>
      )}
    </div>
  </>
);

export default Experience;
