import Section from "@/components/Section";
import profilePhoto from "@/assets/profile-photo.png";

const highlights = [
  {
    title: "Solution Architecture",
    description: "Turning client requirements into data and infrastructure architecture",
  },
  {
    title: "Technical Leadership",
    description: "Sprint planning, task breakdown, code review and mentoring for a team of six",
  },
  {
    title: "DevOps",
    description: "Docker, Linux administration, and VPS deployments with nginx, Coolify and Dokploy",
  },
];

const About = () => (
  <Section id="about" title="About">
    <div className="grid gap-12 lg:grid-cols-[1fr_20rem] lg:gap-16">
      <div>
        <div className="max-w-[62ch] space-y-5 text-lg text-pretty">
          <p>
            I'm a Senior Software Engineer with 4 years of experience building business systems. At Digiden IT I work
            as a consulting solution architect and technical lead: I gather requirements from clients, design the data
            and infrastructure architecture, break the work into sprint tasks and own delivery. At All Generation Tech
            I build enterprise insurance solutions on Unqork for Intact Insurance and American National.
          </p>
          <p className="text-muted-foreground">
            My core stack is Java, Spring Boot and PostgreSQL on the back end, with React, Next.js and React Native on
            the front. I run deployments on VPS infrastructure with nginx, Docker, Coolify and Dokploy. I mentor
            junior engineers, and I'm working toward larger, cross-system architecture decisions.
          </p>
        </div>

        <dl className="mt-10 border-t border-border">
          {highlights.map((item) => (
            <div key={item.title} className="gap-x-8 border-b border-border py-5 sm:grid sm:grid-cols-[13rem_1fr]">
              <dt className="font-display font-semibold">{item.title}</dt>
              <dd className="mt-1 text-muted-foreground sm:mt-0">{item.description}</dd>
            </div>
          ))}
        </dl>
      </div>

      <img
        src={profilePhoto}
        alt="MD Zanea Alam Jahid"
        className="aspect-[4/5] w-56 rounded-2xl border border-border bg-muted object-cover object-top lg:w-full"
      />
    </div>
  </Section>
);

export default About;
