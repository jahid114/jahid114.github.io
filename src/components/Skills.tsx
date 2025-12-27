import { Code2, Database, Settings, Cloud, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";

const skillCategories = [
  {
    icon: Code2,
    title: "Languages & Frameworks",
    skills: ["Java", "TypeScript", "JavaScript", "Python", "Spring Boot", "React", "Next.js", "Express", "NestJS"],
  },
  {
    icon: Database,
    title: "Databases",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "ElasticSearch", "Redis"],
  },
  {
    icon: Settings,
    title: "DevOps & Tools",
    skills: ["Docker", "Linux", "Git", "GitHub", "Coolify", "MinIO", "Jira", "CI/CD"],
  },
  {
    icon: Cloud,
    title: "Architecture & Design",
    skills: ["REST APIs", "System Design", "Microservices", "Database Design", "Clean Architecture"],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-card relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-mesh opacity-30" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 text-sm font-mono text-primary bg-primary/10 rounded-full border border-primary/20 mb-4">
            <Sparkles className="w-3 h-3" />
            Skills
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mt-2">
            Technical <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Continuously expanding my skill set with focus on System Design and DevOps practices
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
          {skillCategories.map((category, index) => (
            <Card 
              key={index} 
              className="p-4 md:p-6 bg-background/50 border-border hover:border-primary/50 transition-all duration-300 card-lift glow-border group"
            >
              <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-6">
                <div className="p-2 md:p-3 rounded-lg md:rounded-xl bg-gradient-to-br from-primary to-chart-2 group-hover:scale-110 transition-transform duration-300">
                  <category.icon className="w-5 h-5 md:w-6 md:h-6 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-lg md:text-xl text-foreground">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-1.5 md:gap-2">
                {category.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 md:px-4 py-1.5 md:py-2 text-xs md:text-sm font-medium rounded-full bg-primary/10 text-foreground border border-primary/20 hover:bg-primary hover:text-primary-foreground hover:border-primary hover:scale-105 transition-all duration-300 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
