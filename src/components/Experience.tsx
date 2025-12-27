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

        {/* Winding Road Journey */}
        <div className="max-w-6xl mx-auto relative">
          
          {/* SVG Winding Road */}
          <svg 
            className="absolute inset-0 w-full h-full pointer-events-none" 
            viewBox="0 0 1000 1600" 
            preserveAspectRatio="none"
            style={{ minHeight: '100%' }}
          >
            {/* Road path - winding snake pattern */}
            <path
              d="M 500 0 
                 L 500 100
                 Q 500 150, 750 150
                 L 850 150
                 Q 900 150, 900 200
                 L 900 350
                 Q 900 400, 850 400
                 L 150 400
                 Q 100 400, 100 450
                 L 100 600
                 Q 100 650, 150 650
                 L 850 650
                 Q 900 650, 900 700
                 L 900 850
                 Q 900 900, 850 900
                 L 150 900
                 Q 100 900, 100 950
                 L 100 1100
                 Q 100 1150, 150 1150
                 L 850 1150
                 Q 900 1150, 900 1200
                 L 900 1350
                 Q 900 1400, 850 1400
                 L 500 1400
                 L 500 1600"
              fill="none"
              stroke="hsl(var(--muted))"
              strokeWidth="60"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.6"
            />
            {/* Road border left */}
            <path
              d="M 500 0 
                 L 500 100
                 Q 500 150, 750 150
                 L 850 150
                 Q 900 150, 900 200
                 L 900 350
                 Q 900 400, 850 400
                 L 150 400
                 Q 100 400, 100 450
                 L 100 600
                 Q 100 650, 150 650
                 L 850 650
                 Q 900 650, 900 700
                 L 900 850
                 Q 900 900, 850 900
                 L 150 900
                 Q 100 900, 100 950
                 L 100 1100
                 Q 100 1150, 150 1150
                 L 850 1150
                 Q 900 1150, 900 1200
                 L 900 1350
                 Q 900 1400, 850 1400
                 L 500 1400
                 L 500 1600"
              fill="none"
              stroke="hsl(var(--primary))"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.5"
              style={{ transform: 'translateX(-29px)' }}
            />
            {/* Road border right */}
            <path
              d="M 500 0 
                 L 500 100
                 Q 500 150, 750 150
                 L 850 150
                 Q 900 150, 900 200
                 L 900 350
                 Q 900 400, 850 400
                 L 150 400
                 Q 100 400, 100 450
                 L 100 600
                 Q 100 650, 150 650
                 L 850 650
                 Q 900 650, 900 700
                 L 900 850
                 Q 900 900, 850 900
                 L 150 900
                 Q 100 900, 100 950
                 L 100 1100
                 Q 100 1150, 150 1150
                 L 850 1150
                 Q 900 1150, 900 1200
                 L 900 1350
                 Q 900 1400, 850 1400
                 L 500 1400
                 L 500 1600"
              fill="none"
              stroke="hsl(var(--primary))"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.5"
              style={{ transform: 'translateX(29px)' }}
            />
            {/* Center dashed line */}
            <path
              d="M 500 0 
                 L 500 100
                 Q 500 150, 750 150
                 L 850 150
                 Q 900 150, 900 200
                 L 900 350
                 Q 900 400, 850 400
                 L 150 400
                 Q 100 400, 100 450
                 L 100 600
                 Q 100 650, 150 650
                 L 850 650
                 Q 900 650, 900 700
                 L 900 850
                 Q 900 900, 850 900
                 L 150 900
                 Q 100 900, 100 950
                 L 100 1100
                 Q 100 1150, 150 1150
                 L 850 1150
                 Q 900 1150, 900 1200
                 L 900 1350
                 Q 900 1400, 850 1400
                 L 500 1400
                 L 500 1600"
              fill="none"
              stroke="hsl(var(--primary))"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="20 15"
              opacity="0.4"
            />
          </svg>

          {/* Future destination - Rocket */}
          <div className={`flex justify-center mb-12 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
            <div className="relative group z-10">
              <div className="absolute -inset-6 bg-gradient-to-br from-primary/20 via-chart-2/10 to-transparent rounded-full blur-xl animate-pulse opacity-75" />
              <div className="relative flex items-center gap-3 px-6 py-3 bg-card/95 backdrop-blur-md border-2 border-primary/40 rounded-full shadow-lg shadow-primary/10 group-hover:border-primary/60 transition-all duration-300">
                <Rocket className="w-5 h-5 text-primary" />
                <span className="text-sm font-semibold text-foreground font-mono">Future Goals</span>
                <Sparkles className="w-4 h-4 text-chart-2 animate-pulse" />
              </div>
            </div>
          </div>

          {/* Experience cards along the winding road */}
          <div className="relative space-y-8">
            {journeyExperiences.map((exp, index) => {
              const delay = 300 + index * 150;
              // Position cards alternating left/right based on the road curve
              const positions = [
                { align: 'justify-end', cardPos: 'mr-[15%]' },   // Row 1 - right side (curve going right)
                { align: 'justify-start', cardPos: 'ml-[15%]' }, // Row 2 - left side (curve going left)
                { align: 'justify-end', cardPos: 'mr-[15%]' },   // Row 3 - right side
                { align: 'justify-start', cardPos: 'ml-[15%]' }, // Row 4 - left side
                { align: 'justify-end', cardPos: 'mr-[15%]' },   // Row 5 - right side
              ];
              const pos = positions[index % positions.length];
              
              return (
                <div 
                  key={index} 
                  className={`relative flex ${pos.align} transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} py-8`}
                  style={{ transitionDelay: `${delay}ms` }}
                >
                  {/* Card with rounded design */}
                  <Card className={`
                    relative w-[320px] md:w-[380px] ${pos.cardPos} bg-card/95 backdrop-blur-md overflow-hidden z-10
                    border-2 rounded-3xl
                    ${exp.current 
                      ? 'border-primary/60 shadow-xl shadow-primary/15' 
                      : 'border-border/60 hover:border-primary/40'
                    }
                    transition-all duration-500 hover:scale-[1.02] hover:shadow-xl hover:shadow-primary/10
                    group
                  `}>
                    {/* Top accent bar */}
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-chart-2 to-primary opacity-60" />
                    
                    {/* Card content */}
                    <div className="p-6 relative z-10">
                      <ExperienceCard exp={exp} />
                    </div>
                    
                    {/* Bottom connector dot - visual hint that this connects to road */}
                    <div 
                      className={`absolute ${pos.align === 'justify-end' ? 'left-0 -translate-x-1/2' : 'right-0 translate-x-1/2'} top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-primary border-2 border-card`}
                      style={{ boxShadow: '0 0 8px hsl(var(--primary)/0.6)' }}
                    />
                  </Card>
                </div>
              );
            })}
          </div>

          {/* Journey start - Origin point */}
          <div className={`flex justify-center mt-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '1200ms' }}>
            <div className="relative z-10">
              <div className="absolute -inset-4 bg-chart-2/15 rounded-full blur-xl" />
              <div className="relative flex items-center gap-3 px-6 py-3 bg-card/95 backdrop-blur-md rounded-full border-2 border-chart-2/40">
                <Terminal className="w-4 h-4 text-chart-2" />
                <span className="text-sm font-mono text-muted-foreground">
                  Journey's Start
                </span>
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