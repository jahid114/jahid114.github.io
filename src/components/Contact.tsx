import { Mail, Phone, MapPin, Github, Linkedin, Send, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-mesh opacity-30" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-radial opacity-50" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 text-sm font-mono text-primary bg-primary/10 rounded-full border border-primary/20 mb-4">
            <Send className="w-3 h-3" />
            Contact
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mt-2">
            Let's <span className="gradient-text">Work Together</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            I'm currently open to senior engineering positions. Feel free to reach out if you'd like to discuss opportunities or collaborations.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {/* Contact Info */}
            <div className="space-y-4 md:space-y-5">
              <Card className="p-4 md:p-6 bg-card border-border hover:border-primary/50 transition-all duration-300 card-lift glow-border group">
                <div className="flex items-center gap-4 md:gap-5">
                  <div className="p-3 md:p-4 rounded-xl md:rounded-2xl bg-gradient-to-br from-primary to-chart-2 group-hover:scale-110 transition-transform duration-300">
                    <Mail className="w-5 h-5 md:w-6 md:h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Email</p>
                    <a
                      href="mailto:jahidctgcse@gmail.com"
                      className="font-semibold text-foreground hover:text-primary transition-colors text-base md:text-lg break-all"
                    >
                      jahidctgcse@gmail.com
                    </a>
                  </div>
                </div>
              </Card>

              <Card className="p-4 md:p-6 bg-card border-border hover:border-primary/50 transition-all duration-300 card-lift glow-border group">
                <div className="flex items-center gap-4 md:gap-5">
                  <div className="p-3 md:p-4 rounded-xl md:rounded-2xl bg-gradient-to-br from-primary to-chart-2 group-hover:scale-110 transition-transform duration-300">
                    <Phone className="w-5 h-5 md:w-6 md:h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Phone</p>
                    <a
                      href="tel:+8801935435096"
                      className="font-semibold text-foreground hover:text-primary transition-colors text-base md:text-lg"
                    >
                      +880 1935 435096
                    </a>
                  </div>
                </div>
              </Card>

              <Card className="p-4 md:p-6 bg-card border-border hover:border-primary/50 transition-all duration-300 card-lift glow-border group">
                <div className="flex items-center gap-4 md:gap-5">
                  <div className="p-3 md:p-4 rounded-xl md:rounded-2xl bg-gradient-to-br from-primary to-chart-2 group-hover:scale-110 transition-transform duration-300">
                    <MapPin className="w-5 h-5 md:w-6 md:h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Location</p>
                    <p className="font-semibold text-foreground text-base md:text-lg">Chittagong, Bangladesh</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* CTA Card */}
            <Card className="p-6 md:p-8 bg-gradient-to-br from-primary/20 via-chart-2/10 to-primary/5 border-primary/30 relative overflow-hidden">
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-32 md:w-40 h-32 md:h-40 bg-primary/10 rounded-full blur-2xl" />
              <div className="absolute bottom-0 left-0 w-24 md:w-32 h-24 md:h-32 bg-chart-2/10 rounded-full blur-2xl" />
              
              <div className="relative z-10">
                <h3 className="text-lg md:text-xl font-bold text-foreground mb-3 md:mb-4">
                  Ready to Connect?
                </h3>
                <p className="text-sm md:text-base text-muted-foreground mb-6 md:mb-8 leading-relaxed">
                  Whether you have a position in mind, a project to discuss, or just want to say hello, I'd love to hear from you.
                </p>

                <div className="space-y-4">
                  <Button
                    size="lg"
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-base glow-primary transition-all duration-300 hover:scale-[1.02] group"
                    asChild
                  >
                    <a href="mailto:jahidctgcse@gmail.com">
                      <Send className="w-5 h-5 mr-2" />
                      Send Email
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </Button>

                  <div className="flex gap-4 justify-center pt-6">
                    <a
                      href="https://github.com/jahid114"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-4 bg-background rounded-2xl border border-border hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 hover:scale-110 group"
                      aria-label="GitHub"
                    >
                      <Github className="w-6 h-6 text-foreground group-hover:text-primary transition-colors" />
                    </a>
                    <a
                      href="https://linkedin.com/in/mdzaneaalamjahid"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-4 bg-background rounded-2xl border border-border hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 hover:scale-110 group"
                      aria-label="LinkedIn"
                    >
                      <Linkedin className="w-6 h-6 text-foreground group-hover:text-primary transition-colors" />
                    </a>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
