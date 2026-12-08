import { useState } from "react";
import { Check, Copy, Github, Linkedin, Mail } from "lucide-react";
import Section from "@/components/Section";
import { Button } from "@/components/ui/button";
import { copyEmail, site } from "@/lib/site";

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    if (await copyEmail()) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <Section id="contact" title="Contact">
      <div className="panel grid gap-10 p-8 sm:p-12 lg:grid-cols-[1.2fr_1fr] lg:items-end">
        <div>
          <h3 className="text-balance font-display text-3xl font-semibold sm:text-4xl">Let's work together</h3>
          <p className="mt-4 max-w-[52ch] text-muted-foreground text-pretty">
            I'm currently open to senior engineering positions. Feel free to reach out if you'd like to discuss
            opportunities or collaborations.
          </p>
          <p className="mt-6 text-sm text-muted-foreground">{site.location}</p>
        </div>

        <div className="flex flex-col gap-3">
          <Button asChild size="lg" className="h-12 justify-start rounded-full px-6">
            <a href={`mailto:${site.email}`}>
              <Mail className="mr-3 h-4 w-4" />
              {site.email}
            </a>
          </Button>
          <Button variant="outline" size="lg" className="h-12 justify-start rounded-full px-6" onClick={onCopy}>
            {copied ? <Check className="mr-3 h-4 w-4" /> : <Copy className="mr-3 h-4 w-4" />}
            {copied ? "Copied" : "Copy email"}
          </Button>
          <div className="grid grid-cols-2 gap-3">
            <Button asChild variant="outline" size="lg" className="h-12 rounded-full">
              <a href={site.github} target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-4 w-4" />
                GitHub
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-12 rounded-full">
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin className="mr-2 h-4 w-4" />
                LinkedIn
              </a>
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Contact;
