import { Briefcase, Calendar, MapPin, ArrowRight, Rocket, Sparkles, Code, Terminal } from "lucide-react";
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
      {/* Futuristic grid background */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(hsl(var(--primary)) 1px, transparent 1px),
              linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      {/* Animated background gradients */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/8 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-chart-2/8 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
      
      {/* Floating code particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {['<>', '/>', '{}', '[]', '()', '=>', '&&', '||'].map((symbol, i) => (
          <div
            key={i}
            className="absolute text-primary/20 font-mono text-sm animate-float-code"
            style={{
              left: `${10 + i * 12}%`,
              top: `${15 + (i % 4) * 20}%`,
              animationDelay: `${i * 0.7}s`,
              animationDuration: `${4 + i * 0.3}s`,
            }}
          >
            {symbol}
          </div>
        ))}
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 text-sm font-mono text-primary bg-primary/10 rounded-full border border-primary/20 mb-4">
            <Terminal className="w-3 h-3" />
            ~/experience
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mt-2">
            The Code <span className="gradient-text">Highway</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto font-mono text-sm">
            {"// navigating through the tech landscape"}
          </p>
        </div>

        {/* Futuristic Road Journey */}
        <div className="max-w-5xl mx-auto relative">
          
          {/* The Tech Road - Central Highway */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-24 md:w-32">
            {/* Road base with perspective */}
            <div className="absolute inset-0 bg-gradient-to-b from-muted/80 via-muted/60 to-muted/40 rounded-lg" 
                 style={{ 
                   boxShadow: 'inset 0 0 30px hsl(var(--primary)/0.1), 0 0 60px hsl(var(--primary)/0.05)' 
                 }} 
            />
            
            {/* Road borders - circuit lines */}
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-chart-2 to-primary opacity-60" 
                 style={{ boxShadow: '0 0 10px hsl(var(--primary)/0.5)' }} />
            <div className="absolute right-0 top-0 bottom-0 w-1 bg-gradient-to-b from-chart-2 via-primary to-chart-2 opacity-60"
                 style={{ boxShadow: '0 0 10px hsl(var(--chart-2)/0.5)' }} />
            
            {/* Center dashed line - data flow */}
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 overflow-hidden">
              <div 
                className={`w-full h-[200%] ${isVisible ? 'animate-data-flow' : ''}`}
                style={{
                  background: 'repeating-linear-gradient(180deg, hsl(var(--primary)) 0px, hsl(var(--primary)) 20px, transparent 20px, transparent 40px)'
                }}
              />
            </div>
            
            {/* Binary data streams on the road */}
            <div className="absolute inset-x-2 top-0 bottom-0 overflow-hidden opacity-20">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className={`absolute text-[8px] font-mono text-primary whitespace-nowrap ${isVisible ? 'animate-binary-stream' : ''}`}
                  style={{
                    left: `${20 + i * 30}%`,
                    animationDelay: `${i * 2}s`,
                    animationDuration: '8s'
                  }}
                >
                  {Array(50).fill(0).map(() => Math.round(Math.random())).join('')}
                </div>
              ))}
            </div>

            {/* Code snippet particles floating on road */}
            <div className="absolute inset-0 overflow-hidden">
              {isVisible && ['const', 'async', 'await', 'return', 'export', 'import', 'class', 'function'].map((snippet, i) => (
                <div
                  key={i}
                  className="absolute text-[10px] font-mono text-primary/40 animate-code-float"
                  style={{
                    left: `${10 + (i % 2) * 60}%`,
                    animationDelay: `${i * 1.2}s`,
                    animationDuration: `${6 + (i % 3)}s`
                  }}
                >
                  {snippet}
                </div>
              ))}
            </div>

            {/* Floating curly braces */}
            <div className="absolute inset-0 overflow-hidden">
              {isVisible && ['{', '}', '()', '[]', ';', '=>'].map((char, i) => (
                <div
                  key={`char-${i}`}
                  className="absolute text-lg font-mono text-chart-2/30 animate-symbol-drift"
                  style={{
                    left: `${15 + (i % 3) * 30}%`,
                    animationDelay: `${i * 0.8}s`,
                    animationDuration: `${5 + i * 0.5}s`
                  }}
                >
                  {char}
                </div>
              ))}
            </div>

            {/* Traveling data packets */}
            {isVisible && [...Array(4)].map((_, i) => (
              <div
                key={i}
                className="absolute left-1/2 -translate-x-1/2 animate-travel-packet"
                style={{
                  animationDelay: `${i * 2}s`,
                }}
              >
                <div 
                  className="w-3 h-3 rounded-full bg-primary"
                  style={{ boxShadow: '0 0 15px hsl(var(--primary)), 0 0 30px hsl(var(--primary)/0.5)' }}
                />
                {/* Trailing particles */}
                <div className="absolute top-3 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-primary/60" style={{ boxShadow: '0 0 8px hsl(var(--primary)/0.5)' }} />
                <div className="absolute top-5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary/40" style={{ boxShadow: '0 0 6px hsl(var(--primary)/0.3)' }} />
              </div>
            ))}

            {/* Hexagon tech nodes */}
            {isVisible && [...Array(5)].map((_, i) => (
              <div
                key={`hex-${i}`}
                className="absolute left-1/2 -translate-x-1/2 animate-hex-float"
                style={{
                  top: `${15 + i * 18}%`,
                  animationDelay: `${i * 0.6}s`,
                }}
              >
                <div className="w-2 h-2 rotate-45 border border-chart-2/40 bg-chart-2/10" />
              </div>
            ))}
          </div>

          {/* Future destination - Rocket */}
          <div className={`flex justify-center mb-20 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
            <div className="relative group z-10">
              <div className="absolute -inset-8 bg-gradient-to-br from-primary/30 via-chart-2/20 to-transparent rounded-2xl blur-2xl animate-pulse opacity-75" />
              <div className="relative flex items-center gap-3 px-8 py-4 bg-card/95 backdrop-blur-md border-2 border-primary/40 rounded-xl shadow-2xl shadow-primary/20 group-hover:border-primary/60 transition-all duration-300 group-hover:scale-105">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary/20 rounded-full border border-primary/30">
                  <Code className="w-3 h-3 text-primary" />
                </div>
                <Rocket className="w-5 h-5 text-primary animate-bounce" style={{ animationDuration: '2s' }} />
                <span className="text-base font-semibold text-foreground font-mono">future.goals()</span>
                <Sparkles className="w-4 h-4 text-chart-2 animate-pulse" />
              </div>
            </div>
          </div>

          {/* Experience cards as road stops */}
          <div className="relative space-y-16 md:space-y-20">
            {journeyExperiences.map((exp, index) => {
              const isEven = index % 2 === 0;
              const delay = 300 + index * 150;
              
              return (
                <div 
                  key={index} 
                  className={`relative flex items-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} ${isEven ? 'justify-start' : 'justify-end'}`}
                  style={{ transitionDelay: `${delay}ms` }}
                >
                  {/* Road stop marker - futuristic checkpoint */}
                  <div className="absolute left-1/2 -translate-x-1/2 z-20">
                    <div className={`relative ${exp.current ? 'w-14 h-14' : 'w-12 h-12'}`}>
                      {/* Outer ring */}
                      <div 
                        className={`absolute inset-0 rounded-xl rotate-45 border-2 ${exp.current ? 'border-primary animate-pulse' : 'border-primary/50'}`}
                        style={{ boxShadow: exp.current ? '0 0 20px hsl(var(--primary)/0.6), inset 0 0 10px hsl(var(--primary)/0.3)' : '0 0 10px hsl(var(--primary)/0.3)' }}
                      />
                      {/* Inner content */}
                      <div className="absolute inset-2 rounded-lg rotate-45 bg-card border border-primary/30 flex items-center justify-center">
                        <span className="text-primary font-mono text-xs font-bold -rotate-45">
                          {String(experiences.length - index).padStart(2, '0')}
                        </span>
                      </div>
                      {/* Pulse rings for current */}
                      {exp.current && (
                        <>
                          <div className="absolute -inset-2 rounded-xl rotate-45 border border-primary/30 animate-ping" style={{ animationDuration: '2s' }} />
                          <div className="absolute -inset-4 rounded-xl rotate-45 border border-primary/20 animate-ping" style={{ animationDuration: '2.5s' }} />
                        </>
                      )}
                    </div>
                  </div>

                  {/* Connector beam from card to road */}
                  <div 
                    className={`absolute top-1/2 -translate-y-1/2 h-0.5 ${isEven ? 'right-[calc(50%+48px)] left-[calc(50%-48px)] md:left-auto md:w-16' : 'left-[calc(50%+48px)] right-[calc(50%-48px)] md:right-auto md:w-16'}`}
                  >
                    <div 
                      className="h-full w-full bg-gradient-to-r from-primary/80 to-primary/20"
                      style={{ 
                        boxShadow: '0 0 10px hsl(var(--primary)/0.5)',
                        background: isEven 
                          ? 'linear-gradient(90deg, hsl(var(--primary)/0.2), hsl(var(--primary)/0.8))' 
                          : 'linear-gradient(90deg, hsl(var(--primary)/0.8), hsl(var(--primary)/0.2))'
                      }}
                    />
                    {/* Connection node */}
                    <div 
                      className={`absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary ${isEven ? 'left-0' : 'right-0'}`}
                      style={{ boxShadow: '0 0 8px hsl(var(--primary))' }}
                    />
                  </div>

                  {/* Card */}
                  <Card className={`
                    relative w-[calc(50%-60px)] md:w-[calc(50%-80px)] p-6 bg-card/95 backdrop-blur-md border overflow-visible z-10
                    ${exp.current 
                      ? 'border-primary/50 shadow-2xl shadow-primary/20' 
                      : 'border-border hover:border-primary/40'
                    }
                    transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-primary/10
                    group
                  `}>
                    {/* Corner accents */}
                    <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary/40 rounded-tl-lg" />
                    <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary/40 rounded-tr-lg" />
                    <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary/40 rounded-bl-lg" />
                    <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary/40 rounded-br-lg" />
                    
                    {/* Shimmer effect on hover */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none overflow-hidden rounded-lg">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                    </div>
                    
                    {/* Card content */}
                    <div className="relative z-10">
                      <ExperienceCard exp={exp} />
                    </div>
                  </Card>
                </div>
              );
            })}
          </div>

          {/* Journey start - Origin point */}
          <div className={`flex justify-center mt-20 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '1200ms' }}>
            <div className="relative z-10">
              <div className="absolute -inset-4 bg-chart-2/20 rounded-xl blur-xl" />
              <div className="relative flex items-center gap-3 px-6 py-3 bg-card/95 backdrop-blur-md rounded-xl border border-chart-2/40">
                <Terminal className="w-4 h-4 text-chart-2" />
                <span className="text-sm font-mono text-muted-foreground">
                  <span className="text-chart-2">$</span> init journey --start
                </span>
                <div className="w-2 h-4 bg-chart-2 animate-blink-cursor" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom animation styles */}
      <style>{`
        @keyframes float-code {
          0%, 100% { transform: translateY(0) rotate(0deg); opacity: 0.2; }
          50% { transform: translateY(-30px) rotate(5deg); opacity: 0.4; }
        }
        .animate-float-code {
          animation: float-code 5s ease-in-out infinite;
        }
        
        @keyframes data-flow {
          0% { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }
        .animate-data-flow {
          animation: data-flow 3s linear infinite;
        }
        
        @keyframes binary-stream {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100vh); }
        }
        .animate-binary-stream {
          animation: binary-stream 10s linear infinite;
        }
        
        @keyframes travel-packet {
          0% { top: 100%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 0%; opacity: 0; }
        }
        .animate-travel-packet {
          animation: travel-packet 5s ease-in-out infinite;
        }
        
        @keyframes blink-cursor {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
        .animate-blink-cursor {
          animation: blink-cursor 1s step-end infinite;
        }
        
        @keyframes code-float {
          0% { top: 100%; opacity: 0; transform: translateX(0); }
          10% { opacity: 0.5; }
          50% { transform: translateX(10px); }
          90% { opacity: 0.5; }
          100% { top: -5%; opacity: 0; transform: translateX(-5px); }
        }
        .animate-code-float {
          animation: code-float 7s ease-in-out infinite;
        }
        
        @keyframes symbol-drift {
          0% { top: 100%; opacity: 0; transform: rotate(0deg) scale(0.8); }
          20% { opacity: 0.4; }
          50% { transform: rotate(180deg) scale(1.2); }
          80% { opacity: 0.4; }
          100% { top: -10%; opacity: 0; transform: rotate(360deg) scale(0.8); }
        }
        .animate-symbol-drift {
          animation: symbol-drift 8s ease-in-out infinite;
        }
        
        @keyframes hex-float {
          0%, 100% { transform: translateX(-50%) translateY(0) rotate(45deg); opacity: 0.3; }
          50% { transform: translateX(-50%) translateY(-15px) rotate(45deg); opacity: 0.6; }
        }
        .animate-hex-float {
          animation: hex-float 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

// Experience card component
const ExperienceCard = ({ exp }: { exp: typeof experiences[0] }) => (
  <div className="relative">
    {exp.current && (
      <div className="flex items-center gap-2 mb-3">
        <span className="inline-flex items-center px-3 py-1 text-xs font-mono font-semibold text-primary bg-primary/10 rounded-md border border-primary/20">
          <span className="w-1.5 h-1.5 rounded-full bg-primary mr-2 animate-pulse" />
          ACTIVE
        </span>
      </div>
    )}
    
    <div className="mb-4">
      <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors duration-300">{exp.role}</h3>
      <p className="text-primary font-semibold text-base">{exp.company}</p>
    </div>

    <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-4">
      <div className="flex items-center gap-1.5 bg-muted/50 px-2 py-1 rounded-md font-mono text-xs">
        <Calendar className="w-3.5 h-3.5 text-primary/70" />
        <span>{exp.period}</span>
      </div>
      <div className="flex items-center gap-1.5 bg-muted/50 px-2 py-1 rounded-md font-mono text-xs">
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
          className="text-xs px-2.5 py-1 bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 hover:scale-105 transition-all duration-200 font-mono"
        >
          {tech}
        </Badge>
      ))}
      {exp.technologies.length > 5 && (
        <Badge variant="secondary" className="text-xs px-2.5 py-1 bg-muted text-muted-foreground border-0 font-mono">
          +{exp.technologies.length - 5}
        </Badge>
      )}
    </div>
  </div>
);

export default Experience;