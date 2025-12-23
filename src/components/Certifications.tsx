import { Award, ExternalLink } from "lucide-react";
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
    <section className="py-16 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-primary font-mono text-sm">Certifications</span>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mt-2">
            Continuous Learning
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {certifications.map((cert, index) => (
            <Card key={index} className="p-5 bg-background border-border hover:border-primary/50 transition-colors">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Award className="w-5 h-5 text-primary" />
                </div>
                <span className="text-sm text-primary font-medium">{cert.issuer}</span>
              </div>
              <h3 className="font-semibold text-foreground mb-2">{cert.title}</h3>
              <p className="text-sm text-muted-foreground">{cert.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
