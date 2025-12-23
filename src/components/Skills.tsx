import { Code2, Database, Settings, Cloud } from "lucide-react";
import { Card } from "@/components/ui/card";

const skillCategories = [
  {
    icon: Code2,
    title: "Languages & Frameworks",
    skills: [
      { name: "Java", level: 90 },
      { name: "TypeScript", level: 85 },
      { name: "JavaScript", level: 90 },
      { name: "Python", level: 70 },
      { name: "Spring Boot", level: 90 },
      { name: "React", level: 85 },
      { name: "Next.js", level: 75 },
      { name: "Express/NestJS", level: 80 },
    ],
  },
  {
    icon: Database,
    title: "Databases",
    skills: [
      { name: "PostgreSQL", level: 90 },
      { name: "MySQL", level: 85 },
      { name: "MongoDB", level: 75 },
      { name: "ElasticSearch", level: 80 },
    ],
  },
  {
    icon: Settings,
    title: "DevOps & Tools",
    skills: [
      { name: "Docker", level: 80 },
      { name: "Linux", level: 85 },
      { name: "Git/GitHub", level: 90 },
      { name: "Coolify", level: 75 },
      { name: "MinIO", level: 70 },
      { name: "Jira", level: 85 },
    ],
  },
  {
    icon: Cloud,
    title: "Architecture & Design",
    skills: [
      { name: "REST APIs", level: 90 },
      { name: "System Design", level: 75 },
      { name: "Microservices", level: 70 },
      { name: "Database Design", level: 85 },
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-primary font-mono text-sm">Skills</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-2">
            Technical Expertise
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Continuously expanding my skill set with focus on System Design and DevOps practices
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {skillCategories.map((category, index) => (
            <Card key={index} className="p-6 bg-background border-border">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <category.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold text-lg text-foreground">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-foreground font-medium">{skill.name}</span>
                      <span className="text-muted-foreground">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-primary to-primary/70 rounded-full transition-all duration-500"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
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
