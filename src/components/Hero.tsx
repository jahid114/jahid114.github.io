import { Button } from "@/components/ui/button";
import SystemMap from "@/components/SystemMap";
import profilePhoto from "@/assets/profile-photo.png";
import { site } from "@/lib/site";

const Hero = () => (
  <section id="hero" className="relative isolate overflow-hidden pb-20 pt-32 lg:pb-28 lg:pt-40">
    <div className="bg-grid absolute inset-x-0 top-0 -z-10 h-[36rem]" aria-hidden />

    <div className="mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-14 lg:px-8">
      <div>
        <div className="flex items-center gap-3">
          <img
            src={profilePhoto}
            alt=""
            className="h-12 w-12 rounded-full border border-border bg-muted object-cover object-top"
          />
          <div>
            <p className="font-medium leading-tight">{site.name}</p>
            <p className="text-sm text-muted-foreground">{site.location}</p>
          </div>
        </div>

        <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-sm">
          <span className="h-2 w-2 rounded-full bg-primary" aria-hidden />
          Open to senior engineering roles
        </p>

        <h1 className="mt-7 text-balance font-display text-5xl font-semibold leading-[0.98] sm:text-6xl lg:text-7xl">
          Senior Software Engineer
        </h1>

        <p className="mt-6 max-w-[52ch] text-lg text-muted-foreground text-pretty">
          I design and lead the delivery of business systems: investment, ERP and e-commerce platforms built mainly
          on Spring Boot and React, and deployed on infrastructure I run myself. I work as a solution architect and
          technical lead on consulting projects.
        </p>
        <p className="mt-4 max-w-[52ch] text-muted-foreground text-pretty">
          4 years of experience across 5 companies, on employer, consulting and solo projects.
        </p>

        <div className="mt-9 flex flex-wrap gap-3">
          <Button asChild size="lg" className="rounded-full px-7">
            <a href="#contact">Let's connect</a>
          </Button>
          <Button asChild size="lg" variant="outline" className="rounded-full px-7">
            <a href="#work">View selected work</a>
          </Button>
        </div>
      </div>

      <SystemMap />
    </div>
  </section>
);

export default Hero;
