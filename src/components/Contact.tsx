import { Mail, Phone, MapPin, Github, Linkedin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-primary font-mono text-sm">Contact</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-2">
            Let's Work Together
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            I'm currently open to senior engineering positions. Feel free to reach out if you'd like to discuss opportunities or collaborations.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              <Card className="p-6 bg-card border-border">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <a
                      href="mailto:jahidctgcse@gmail.com"
                      className="font-medium text-foreground hover:text-primary transition-colors"
                    >
                      jahidctgcse@gmail.com
                    </a>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-card border-border">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <a
                      href="tel:+8801935435096"
                      className="font-medium text-foreground hover:text-primary transition-colors"
                    >
                      +880 1935 435096
                    </a>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-card border-border">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="font-medium text-foreground">Chittagong, Bangladesh</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* CTA Card */}
            <Card className="p-8 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <h3 className="text-xl font-semibold text-foreground mb-4">
                Ready to Connect?
              </h3>
              <p className="text-muted-foreground mb-6">
                Whether you have a position in mind, a project to discuss, or just want to say hello, I'd love to hear from you.
              </p>

              <div className="space-y-4">
                <Button
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                  asChild
                >
                  <a href="mailto:jahidctgcse@gmail.com">
                    <Send className="w-4 h-4 mr-2" />
                    Send Email
                  </a>
                </Button>

                <div className="flex gap-4 justify-center pt-4">
                  <a
                    href="https://github.com/jahid114"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-background rounded-lg border border-border hover:border-primary/50 transition-colors"
                    aria-label="GitHub"
                  >
                    <Github className="w-5 h-5 text-foreground" />
                  </a>
                  <a
                    href="https://linkedin.com/in/mdzaneaalamjahid"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-background rounded-lg border border-border hover:border-primary/50 transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-5 h-5 text-foreground" />
                  </a>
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
