import { Code2, Database, Settings, Cloud, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";

const skillCategories = [
  {
    icon: Code2,
    title: "Languages & Frameworks",
    color: "from-primary to-chart-2",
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
    color: "from-chart-2 to-primary",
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
    color: "from-primary to-chart-1",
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
    color: "from-chart-1 to-chart-2",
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

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {skillCategories.map((category, index) => (
            <Card 
              key={index} 
              className="p-6 bg-background/50 border-border hover:border-primary/50 transition-all duration-300 card-lift glow-border group"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${category.color} group-hover:scale-110 transition-transform duration-300`}>
                  <category.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-xl text-foreground">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, i) => (
                  <div key={i} className="group/skill">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-foreground font-medium group-hover/skill:text-primary transition-colors">{skill.name}</span>
                      <span className="text-muted-foreground">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-muted/50 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${category.color} rounded-full transition-all duration-700 ease-out`}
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
