import { MapPin, Mail, Phone, Target, TrendingUp, Server } from "lucide-react";
import { Card } from "@/components/ui/card";

const About = () => {
  const highlights = [
    {
      icon: Target,
      title: "Senior Role Focus",
      description: "Actively pursuing senior engineering positions with leadership responsibilities",
    },
    {
      icon: TrendingUp,
      title: "System Design",
      description: "Deepening expertise in distributed systems and scalable architecture patterns",
    },
    {
      icon: Server,
      title: "DevOps & Cloud",
      description: "Expanding skills in Docker, Linux administration, and cloud-native deployments",
    },
  ];

  return (
    <section id="about" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-primary font-mono text-sm">About Me</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-2">
            Passionate Software Engineer
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Bio Section */}
          <div>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              I'm a Software Engineer with over 3 years of experience building 
              enterprise-grade applications. Currently working at All Generation Tech 
              developing solutions for major insurance companies, while also mentoring 
              junior engineers and architecting systems at Digiden IT.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              My journey spans from building full-stack applications to designing 
              complex backend systems using Java Spring Boot and React. I'm particularly 
              passionate about creating scalable architectures and am actively expanding 
              my expertise in System Design and DevOps practices.
            </p>

            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                <span>Chittagong, Bangladesh</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary" />
                <a href="mailto:jahidctgcse@gmail.com" className="hover:text-primary transition-colors">
                  jahidctgcse@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary" />
                <span>+880 1935 435096</span>
              </div>
            </div>
          </div>

          {/* Highlights Grid */}
          <div className="space-y-4">
            {highlights.map((item, index) => (
              <Card key={index} className="p-6 bg-background border-border hover:border-primary/50 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
