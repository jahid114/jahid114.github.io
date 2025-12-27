import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";
import profilePhoto from "@/assets/profile-photo.png";
import { useState, useEffect } from "react";

const Hero = () => {
  const fullName = "MD Zanea Alam Jahid";
  const [displayedText, setDisplayedText] = useState("");
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  useEffect(() => {
    let currentIndex = 0;
    let isDeleting = false;
    let timeoutId: NodeJS.Timeout;
    
    const typeChar = () => {
      if (!isDeleting) {
        // Typing forward
        if (currentIndex <= fullName.length) {
          setDisplayedText(fullName.slice(0, currentIndex));
          currentIndex++;
          timeoutId = setTimeout(typeChar, 100);
        } else {
          // Finished typing, pause then start deleting
          setIsTypingComplete(true);
          timeoutId = setTimeout(() => {
            isDeleting = true;
            typeChar();
          }, 2000); // 2 second pause before deleting
        }
      } else {
        // Deleting
        if (currentIndex > 0) {
          currentIndex--;
          setDisplayedText(fullName.slice(0, currentIndex));
          timeoutId = setTimeout(typeChar, 50);
        } else {
          // Finished deleting, pause then start typing again
          setIsTypingComplete(false);
          isDeleting = false;
          timeoutId = setTimeout(typeChar, 1000); // 1 second pause before retyping
        }
      }
    };
    
    typeChar();

    return () => clearTimeout(timeoutId);
  }, []);

  // Split the displayed text for styling
  const firstPart = displayedText.slice(0, 14); // "MD Zanea Alam "
  const secondPart = displayedText.slice(14);   // "Jahid"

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
      <div className="relative z-10 container mx-auto px-4">
        <div className="opacity-0 animate-fade-in">
          {/* Two Column Layout for Large Screens */}
          <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20">
            
            {/* Left Side - Profile Photo */}
            <div className="flex-shrink-0 relative">
              {/* Subtle gradient glow behind the image */}
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/15 via-chart-2/10 to-transparent rounded-3xl blur-2xl" />
              
              {/* Profile image with gradient mask for blending */}
              <div className="relative w-52 h-60 md:w-64 md:h-80 lg:w-72 lg:h-[22rem]">
                <img 
                  src={profilePhoto} 
                  alt="MD Zanea Alam Jahid - Software Engineer"
                  className="w-full h-full object-contain drop-shadow-lg"
                  style={{
                    maskImage: 'linear-gradient(to bottom, black 0%, black 60%, transparent 95%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 60%, transparent 95%)'
                  }}
                />
              </div>
            </div>

            {/* Right Side - Content */}
            <div className="text-center lg:text-left max-w-xl">
              {/* Name with typing animation */}
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-4 leading-tight min-h-[4rem] md:min-h-[5rem]">
                <span className="gradient-text">{firstPart}</span>
                {displayedText.length > 14 && (
                  <>
                    <br />
                    <span className="text-foreground">{secondPart}</span>
                  </>
                )}
              </h1>

              {/* Role */}
              <div className="flex items-center justify-center lg:justify-start gap-3 mb-4">
                <div className="h-px w-8 bg-gradient-to-r from-transparent to-primary" />
                <p className="text-lg md:text-xl text-primary font-medium tracking-wide">
                  Software Engineer
                </p>
                <div className="h-px w-8 bg-gradient-to-l from-transparent to-primary" />
              </div>

              {/* Description */}
              <p className="text-muted-foreground mb-8 text-base leading-relaxed">
                Building scalable enterprise solutions with expertise in{" "}
                <span className="text-primary font-semibold">Java Spring Boot</span>,{" "}
                <span className="text-primary font-semibold">React</span>, and{" "}
                <span className="text-primary font-semibold">System Design</span>. 
                Passionate about DevOps and cloud-native architectures.
              </p>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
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
              <div className="flex items-center justify-center lg:justify-start gap-6 mt-10 opacity-0 animate-fade-in stagger-3">
                <div className="text-center lg:text-left">
                  <p className="text-2xl md:text-3xl font-bold gradient-text">3+</p>
                  <p className="text-xs text-muted-foreground">Years Experience</p>
                </div>
                <div className="h-10 w-px bg-border" />
                <div className="text-center lg:text-left">
                  <p className="text-2xl md:text-3xl font-bold gradient-text">10+</p>
                  <p className="text-xs text-muted-foreground">Projects Delivered</p>
                </div>
                <div className="h-10 w-px bg-border" />
                <div className="text-center lg:text-left">
                  <p className="text-2xl md:text-3xl font-bold gradient-text">5+</p>
                  <p className="text-xs text-muted-foreground">Companies</p>
                </div>
              </div>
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

// Add cursor pulse keyframe animation
const style = document.createElement('style');
style.textContent = `
  @keyframes cursorPulse {
    0%, 100% { 
      opacity: 1; 
      box-shadow: 0 0 8px hsl(var(--primary)), 0 0 16px hsl(var(--primary)/0.6);
    }
    50% { 
      opacity: 0.6; 
      box-shadow: 0 0 12px hsl(var(--primary)), 0 0 24px hsl(var(--primary)/0.8);
    }
  }
`;
if (!document.querySelector('[data-hero-styles]')) {
  style.setAttribute('data-hero-styles', 'true');
  document.head.appendChild(style);
}

export default Hero;
