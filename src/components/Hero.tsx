import { ArrowDown } from "lucide-react";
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
        <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/80 to-background" />
      </div>

      {/* Animated gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-chart-2/20 rounded-full blur-3xl animate-float-delayed" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="opacity-0 animate-fade-in">
          {/* Profile Photo */}
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-br from-primary to-chart-2 p-1">
                <div className="w-full h-full rounded-full bg-background flex items-center justify-center overflow-hidden">
                  <img 
                    src="/placeholder.svg" 
                    alt="MD Zanea Alam Jahid - Software Engineer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="absolute inset-0 rounded-full bg-primary/20 blur-xl -z-10 animate-pulse" />
            </div>
          </div>

          {/* Name with gradient */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-6 leading-tight">
            <span className="gradient-text">MD Zanea Alam</span>
            <br />
            <span className="text-foreground">Jahid</span>
          </h1>

          {/* Role with typing effect style */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-primary" />
            <p className="text-xl md:text-2xl text-primary font-medium tracking-wide">
              Software Engineer
            </p>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-primary" />
          </div>

          {/* Description */}
          <p className="max-w-2xl mx-auto text-muted-foreground mb-10 text-lg leading-relaxed">
            Building scalable enterprise solutions with expertise in{" "}
            <span className="text-primary font-semibold">Java Spring Boot</span>,{" "}
            <span className="text-primary font-semibold">React</span>, and{" "}
            <span className="text-primary font-semibold">System Design</span>. 
            Passionate about DevOps and cloud-native architectures.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-base glow-primary transition-all duration-300 hover:scale-105"
              asChild
            >
              <a href="#contact">Let's Connect</a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-primary/30 hover:bg-primary/10 hover:border-primary/50 px-8 py-6 text-base transition-all duration-300 hover:scale-105"
              asChild
            >
              <a href="#experience">
                View Experience
                <ArrowDown className="ml-2 w-4 h-4" />
              </a>
            </Button>
          </div>

          {/* Stats */}
          <div className="flex items-center justify-center gap-8 mt-16 opacity-0 animate-fade-in stagger-3">
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold gradient-text">3+</p>
              <p className="text-sm text-muted-foreground">Years Experience</p>
            </div>
            <div className="h-12 w-px bg-border" />
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold gradient-text">10+</p>
              <p className="text-sm text-muted-foreground">Projects Delivered</p>
            </div>
            <div className="h-12 w-px bg-border" />
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold gradient-text">5+</p>
              <p className="text-sm text-muted-foreground">Companies</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="flex flex-col items-center gap-2 opacity-0 animate-fade-in stagger-5">
          <span className="text-xs text-muted-foreground tracking-widest uppercase">Scroll</span>
          <div className="w-6 h-10 rounded-full border-2 border-primary/30 flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-primary rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
