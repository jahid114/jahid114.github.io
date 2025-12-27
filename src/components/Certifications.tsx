import { Award, ExternalLink, GraduationCap } from "lucide-react";
import { Card } from "@/components/ui/card";

const certifications = [
  {
    title: "Java Spring Framework 6 with Spring Boot 3",
    issuer: "Udemy",
    description: "Comprehensive course covering Java, Spring 6, Spring Boot 3, JDBC, JPA, Security, Docker and Microservices",
  },
  {
    title: "JavaScript (Basic)",
    issuer: "HackerRank",
    description: "Functions, Currying, Hoisting, Scope, Inheritance, Events and Error Handling",
  },
  {
    title: "Python (Basic)",
    issuer: "HackerRank",
    description: "Scalar Types, Operators, Control Flow, Strings, Collections, Modularity, Objects and Classes",
  },
];

const Certifications = () => {
  return (
    <section className="py-24 bg-card relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-mesh opacity-20" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 text-sm font-mono text-primary bg-primary/10 rounded-full border border-primary/20 mb-4">
            <GraduationCap className="w-3 h-3" />
            Certifications
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mt-2">
            Continuous <span className="gradient-text">Learning</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Committed to staying current with industry best practices
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 max-w-5xl mx-auto">
          {certifications.map((cert, index) => (
            <Card 
              key={index} 
              className="p-4 md:p-6 bg-background/50 border-border hover:border-primary/50 transition-all duration-300 card-lift glow-border group"
            >
              <div className="flex items-center gap-2 md:gap-3 mb-3 md:mb-4">
                <div className="p-2 md:p-3 rounded-lg md:rounded-xl bg-gradient-to-br from-primary to-chart-2 group-hover:scale-110 transition-transform duration-300">
                  <Award className="w-4 h-4 md:w-5 md:h-5 text-primary-foreground" />
                </div>
                <span className="text-xs md:text-sm font-semibold text-primary">{cert.issuer}</span>
              </div>
              <h3 className="font-semibold text-base md:text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                {cert.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{cert.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
