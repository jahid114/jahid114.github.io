import { Github, Linkedin, Mail, Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 bg-card border-t border-border relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center gap-8">
          {/* Logo */}
          <a href="#" className="font-serif text-3xl font-bold">
            <span className="gradient-text">Jahid</span>
            <span className="text-primary">.</span>
          </a>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/jahid114"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-background border border-border hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 hover:scale-110 group"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
            <a
              href="https://linkedin.com/in/mdzaneaalamjahid"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-background border border-border hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 hover:scale-110 group"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
            <a
              href="mailto:jahidctgcse@gmail.com"
              className="p-3 rounded-full bg-background border border-border hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 hover:scale-110 group"
              aria-label="Email"
            >
              <Mail className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
          </div>

          {/* Copyright */}
          <div className="text-center space-y-2">
            <p className="text-sm text-muted-foreground flex items-center gap-1 justify-center">
              Built with <Heart className="w-4 h-4 text-destructive fill-destructive" /> using React & Tailwind CSS
            </p>
            <p className="text-sm text-muted-foreground">
              © {currentYear} MD Zanea Alam Jahid. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
