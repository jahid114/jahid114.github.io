import { ArrowDown, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="animate-fade-in">
          <span className="inline-block px-4 py-2 mb-6 text-sm font-mono text-primary bg-primary/10 rounded-full border border-primary/20">
            Open to Senior Positions
          </span>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-foreground mb-6 leading-tight">
            MD Zanea Alam Jahid
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-4 font-medium">
            Software Engineer
          </p>

          <p className="max-w-2xl mx-auto text-muted-foreground mb-8 text-lg">
            Building scalable enterprise solutions with expertise in{" "}
            <span className="text-primary font-medium">Java Spring Boot</span>,{" "}
            <span className="text-primary font-medium">React</span>, and{" "}
            <span className="text-primary font-medium">System Design</span>. 
            Passionate about DevOps and cloud-native architectures.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
              asChild
            >
              <a href="#contact">Let's Connect</a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-border hover:bg-accent"
              asChild
            >
              <a href="#experience">
                View Experience
                <ArrowDown className="ml-2 w-4 h-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown className="w-6 h-6 text-muted-foreground" />
      </div>
    </section>
  );
};

export default Hero;
