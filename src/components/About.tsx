import { MapPin, Mail, Phone, Target, TrendingUp, Server, Zap } from "lucide-react";
import { Card } from "@/components/ui/card";

const About = () => {
  const highlights = [
    {
      icon: Target,
      title: "Senior Role Focus",
      description: "Actively pursuing senior engineering positions with leadership responsibilities",
      gradient: "from-primary to-chart-2",
    },
    {
      icon: TrendingUp,
      title: "System Design",
      description: "Deepening expertise in distributed systems and scalable architecture patterns",
      gradient: "from-chart-2 to-primary",
    },
    {
      icon: Server,
      title: "DevOps & Cloud",
      description: "Expanding skills in Docker, Linux administration, and cloud-native deployments",
      gradient: "from-primary to-chart-1",
    },
  ];

  return (
    <section id="about" className="py-24 bg-card relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-mesh opacity-50" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 text-sm font-mono text-primary bg-primary/10 rounded-full border border-primary/20 mb-4">
            <Zap className="w-3 h-3" />
            About Me
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mt-2">
            Passionate <span className="gradient-text">Software Engineer</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Bio Section */}
          <div className="space-y-6">
            <p className="text-muted-foreground text-lg leading-relaxed">
              I'm a Software Engineer with over <span className="text-foreground font-semibold">3 years of experience</span> building 
              enterprise-grade applications. Currently working at All Generation Tech 
              developing solutions for major insurance companies, while also mentoring 
              junior engineers and architecting systems at Digiden IT.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              My journey spans from building full-stack applications to designing 
              complex backend systems using Java Spring Boot and React. I'm particularly 
              passionate about creating scalable architectures and am actively expanding 
              my expertise in <span className="text-primary font-semibold">System Design</span> and <span className="text-primary font-semibold">DevOps</span> practices.
            </p>

            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground pt-4">
              <div className="flex items-center gap-2 px-4 py-2 bg-background rounded-full border border-border">
                <MapPin className="w-4 h-4 text-primary" />
                <span>Chittagong, Bangladesh</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-background rounded-full border border-border">
                <Mail className="w-4 h-4 text-primary" />
                <a href="mailto:jahidctgcse@gmail.com" className="hover:text-primary transition-colors">
                  jahidctgcse@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-background rounded-full border border-border">
                <Phone className="w-4 h-4 text-primary" />
                <span>+880 1935 435096</span>
              </div>
            </div>
          </div>

          {/* Highlights Grid */}
          <div className="space-y-5">
            {highlights.map((item, index) => (
              <Card 
                key={index} 
                className="p-6 bg-background/50 border-border hover:border-primary/50 transition-all duration-300 card-lift glow-border group"
              >
                <div className="flex items-start gap-5">
                  <div className={`p-4 rounded-2xl bg-gradient-to-br ${item.gradient} opacity-90 group-hover:opacity-100 transition-opacity`}>
                    <item.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-foreground mb-1 group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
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
