import { Briefcase, Calendar, MapPin, ArrowRight, Rocket, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useEffect, useRef, useState } from "react";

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
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" className="py-24 bg-background relative overflow-hidden" ref={sectionRef}>
      {/* Animated background gradients */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/8 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-chart-2/8 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-primary/5 to-chart-2/5 rounded-full blur-[120px]" />
      
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-primary/40 rounded-full animate-float"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${3 + i * 0.5}s`,
            }}
          />
        ))}
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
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

        {/* Journey Path */}
        <div className="max-w-4xl mx-auto relative">
          {/* Curved SVG Path */}
          <svg
            className={`absolute left-0 top-0 w-full h-full pointer-events-none transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            style={{ minHeight: '100%' }}
          >
            <defs>
              <linearGradient id="curveGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.9" />
                <stop offset="30%" stopColor="hsl(var(--chart-2))" stopOpacity="0.7" />
                <stop offset="60%" stopColor="hsl(var(--primary))" stopOpacity="0.6" />
                <stop offset="100%" stopColor="hsl(var(--chart-2))" stopOpacity="0.3" />
              </linearGradient>
              <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="0.5" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
              <filter id="softGlow" x="-100%" y="-100%" width="300%" height="300%">
                <feGaussianBlur stdDeviation="1" result="blur"/>
                <feMerge>
                  <feMergeNode in="blur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>
            
            {/* Background glow path */}
            <path
              d="M 50 0 
                 C 30 5, 30 10, 50 15
                 C 70 20, 70 25, 50 30
                 C 30 35, 30 40, 50 45
                 C 70 50, 70 55, 50 60
                 C 30 65, 30 70, 50 75
                 C 70 80, 70 85, 50 90
                 C 40 93, 45 97, 50 100"
              fill="none"
              stroke="url(#curveGradient)"
              strokeWidth="1.5"
              strokeLinecap="round"
              filter="url(#softGlow)"
              className="opacity-40"
              vectorEffect="non-scaling-stroke"
            />
            
            {/* Main curved path */}
            <path
              d="M 50 0 
                 C 30 5, 30 10, 50 15
                 C 70 20, 70 25, 50 30
                 C 30 35, 30 40, 50 45
                 C 70 50, 70 55, 50 60
                 C 30 65, 30 70, 50 75
                 C 70 80, 70 85, 50 90
                 C 40 93, 45 97, 50 100"
              fill="none"
              stroke="url(#curveGradient)"
              strokeWidth="0.4"
              strokeLinecap="round"
              filter="url(#glow)"
              className={`${isVisible ? 'animate-draw-path' : ''}`}
              strokeDasharray="300"
              strokeDashoffset={isVisible ? "0" : "300"}
              style={{ transition: 'stroke-dashoffset 2.5s ease-out' }}
              vectorEffect="non-scaling-stroke"
            />
            
            {/* Animated traveling dot */}
            <circle r="0.8" fill="hsl(var(--primary))" filter="url(#glow)" className={isVisible ? 'animate-travel-dot' : 'opacity-0'}>
              <animateMotion
                dur="6s"
                repeatCount="indefinite"
                path="M 50 0 C 30 5, 30 10, 50 15 C 70 20, 70 25, 50 30 C 30 35, 30 40, 50 45 C 70 50, 70 55, 50 60 C 30 65, 30 70, 50 75 C 70 80, 70 85, 50 90 C 40 93, 45 97, 50 100"
              />
            </circle>
          </svg>

          {/* Future destination */}
          <div className={`flex justify-center mb-8 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
            <div className="relative group">
              <div className="absolute -inset-6 bg-gradient-to-br from-primary/30 via-chart-2/20 to-transparent rounded-full blur-2xl animate-pulse opacity-75 group-hover:opacity-100 transition-opacity" />
              <div className="absolute -inset-3 bg-primary/20 rounded-full blur-xl animate-pulse" style={{ animationDelay: '0.5s' }} />
              <div className="relative flex items-center gap-3 px-8 py-4 bg-card/80 backdrop-blur-sm border-2 border-primary/40 rounded-full shadow-2xl shadow-primary/20 group-hover:border-primary/60 transition-all duration-300 group-hover:scale-105">
                <Rocket className="w-5 h-5 text-primary animate-bounce" style={{ animationDuration: '2s' }} />
                <span className="text-base font-semibold text-foreground">Future Goals</span>
                <Sparkles className="w-4 h-4 text-chart-2 animate-pulse" />
              </div>
            </div>
          </div>

          {/* Experience cards */}
          <div className="relative space-y-6">
            {journeyExperiences.map((exp, index) => {
              const isLeft = index % 2 === 0;
              const delay = 300 + index * 150;
              
              return (
                <div 
                  key={index} 
                  className={`relative flex items-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                  style={{ transitionDelay: `${delay}ms` }}
                >
                  {/* Left side */}
                  <div className={`w-1/2 ${isLeft ? 'pr-8 md:pr-12' : ''}`}>
                    {isLeft && (
                      <div className="ml-auto max-w-md">
                        <ExperienceCard exp={exp} direction="left" />
                      </div>
                    )}
                  </div>

                  {/* Center node */}
                  <div className="absolute left-1/2 -translate-x-1/2 z-20">
                    <div className="relative group">
                      {/* Outer glow rings */}
                      {exp.current && (
                        <>
                          <div className="absolute -inset-6 bg-primary/20 rounded-full blur-xl animate-pulse" />
                          <div className="absolute -inset-4 bg-primary/30 rounded-full blur-md animate-pulse" style={{ animationDelay: '0.3s' }} />
                        </>
                      )}
                      
                      {/* Node */}
                      <div className={`
                        relative w-14 h-14 rounded-full border-4 border-background 
                        flex items-center justify-center cursor-pointer
                        transition-all duration-500 group-hover:scale-125
                        ${exp.current 
                          ? 'bg-gradient-to-br from-primary to-chart-2 shadow-xl shadow-primary/40' 
                          : 'bg-card border-2 border-primary/30 group-hover:border-primary/60'
                        }
                      `}>
                        {/* Inner glow */}
                        <div className={`absolute inset-1 rounded-full ${exp.current ? 'bg-primary/20' : 'bg-transparent'} blur-sm`} />
                        
                        {/* Icon or dot */}
                        {exp.current ? (
                          <Sparkles className="w-5 h-5 text-primary-foreground relative z-10 animate-pulse" />
                        ) : (
                          <div className="w-3 h-3 rounded-full bg-gradient-to-br from-primary/60 to-chart-2/60 group-hover:from-primary group-hover:to-chart-2 transition-all duration-300" />
                        )}
                      </div>

                      {/* Connecting lines to card */}
                      <div className={`absolute top-1/2 -translate-y-1/2 h-0.5 w-8 md:w-12
                        ${isLeft ? '-left-8 md:-left-12' : '-right-8 md:-right-12'}
                        bg-gradient-to-${isLeft ? 'l' : 'r'} from-primary/60 to-transparent
                        group-hover:from-primary transition-all duration-300
                      `} />
                    </div>
                  </div>

                  {/* Right side */}
                  <div className={`w-1/2 ${!isLeft ? 'pl-8 md:pl-12' : ''}`}>
                    {!isLeft && (
                      <div className="max-w-md">
                        <ExperienceCard exp={exp} direction="right" />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Journey start */}
          <div className={`flex justify-center mt-8 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '1000ms' }}>
            <div className="relative">
              <div className="absolute -inset-2 bg-chart-2/20 rounded-full blur-lg" />
              <div className="relative flex items-center gap-2 px-6 py-3 bg-card/80 backdrop-blur-sm rounded-full border border-border">
                <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-chart-2 to-primary animate-pulse" />
                <span className="text-sm font-medium text-muted-foreground">Journey Started</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom animation styles */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0.4; }
          25% { transform: translateY(-20px) translateX(10px); opacity: 0.8; }
          50% { transform: translateY(-10px) translateX(-5px); opacity: 0.6; }
          75% { transform: translateY(-25px) translateX(5px); opacity: 0.7; }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        @keyframes drawPath {
          from { stroke-dashoffset: 2000; }
          to { stroke-dashoffset: 0; }
        }
        .animate-draw-path {
          animation: drawPath 2.5s ease-out forwards;
        }
        @keyframes travelDot {
          0% { opacity: 0; }
          5% { opacity: 1; }
          95% { opacity: 1; }
          100% { opacity: 0; }
        }
        .animate-travel-dot {
          animation: travelDot 6s ease-in-out infinite;
        }
        @keyframes pulse-glow {
          0%, 100% { filter: drop-shadow(0 0 8px hsl(var(--primary)/0.6)); }
          50% { filter: drop-shadow(0 0 20px hsl(var(--primary)/0.9)); }
        }
      `}</style>
    </section>
  );
};

// Experience card component
const ExperienceCard = ({ exp, direction }: { exp: typeof experiences[0]; direction: 'left' | 'right' }) => (
  <Card className={`
    relative p-6 bg-card/80 backdrop-blur-sm border-2 overflow-hidden
    ${exp.current 
      ? 'border-primary/40 shadow-xl shadow-primary/10' 
      : 'border-border hover:border-primary/30'
    }
    transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-primary/20
    group
  `}>
    {/* Gradient border glow on hover */}
    <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}>
      <div className={`absolute ${direction === 'left' ? 'right-0' : 'left-0'} top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-chart-2 to-primary`} />
    </div>
    
    {/* Shimmer effect on hover */}
    <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-primary/5 to-transparent pointer-events-none" />
    
    {/* Content */}
    <div className="relative z-10">
      {exp.current && (
        <div className="flex items-center gap-2 mb-3">
          <span className="inline-flex items-center px-3 py-1 text-xs font-semibold text-primary bg-primary/10 rounded-full border border-primary/20">
            <span className="w-1.5 h-1.5 rounded-full bg-primary mr-2 animate-pulse" />
            Current Role
          </span>
        </div>
      )}
      
      <div className="mb-4">
        <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors duration-300">{exp.role}</h3>
        <p className="text-primary font-semibold text-base">{exp.company}</p>
      </div>

      <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-4">
        <div className="flex items-center gap-1.5 bg-muted/50 px-2 py-1 rounded-md">
          <Calendar className="w-3.5 h-3.5 text-primary/70" />
          <span>{exp.period}</span>
        </div>
        <div className="flex items-center gap-1.5 bg-muted/50 px-2 py-1 rounded-md">
          <MapPin className="w-3.5 h-3.5 text-primary/70" />
          <span>{exp.location}</span>
        </div>
      </div>

      <ul className="space-y-2 mb-4">
        {exp.highlights.slice(0, 2).map((highlight, i) => (
          <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
            <ArrowRight className="w-3.5 h-3.5 text-primary mt-0.5 flex-shrink-0" />
            {highlight}
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-2 pt-4 border-t border-border/50">
        {exp.technologies.slice(0, 5).map((tech, i) => (
          <Badge 
            key={i} 
            variant="secondary" 
            className="text-xs px-2.5 py-1 bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 hover:scale-105 transition-all duration-200"
          >
            {tech}
          </Badge>
        ))}
        {exp.technologies.length > 5 && (
          <Badge variant="secondary" className="text-xs px-2.5 py-1 bg-muted text-muted-foreground border-0">
            +{exp.technologies.length - 5}
          </Badge>
        )}
      </div>
    </div>
  </Card>
);

export default Experience;
