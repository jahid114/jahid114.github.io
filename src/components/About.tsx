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
  <section id="about" className="py-16 lg:py-20 border-t border-border">
    <h2 className="text-3xl font-semibold">About</h2>

    <div className="mt-8 md:grid md:grid-cols-[1fr_11rem] md:gap-10">
      <div className="max-w-[62ch] space-y-5">
        <p>
          I'm a Senior Software Engineer with 4 years of experience building business systems. At Digiden IT I work
          as a consulting solution architect and technical lead: I gather requirements from clients, design the data
          and infrastructure architecture, break the work into sprint tasks and own delivery. At All Generation Tech
          I build enterprise insurance solutions on Unqork for Intact Insurance and American National.
        </p>
        <p>
          My core stack is Java, Spring Boot and PostgreSQL on the back end, with React, Next.js and React Native on
          the front. I run deployments on VPS infrastructure with nginx, Docker, Coolify and Dokploy. I mentor
          junior engineers, and I'm working toward larger, cross-system architecture decisions.
        </p>
      </div>
      <img
        src={profilePhoto}
        alt="MD Zanea Alam Jahid"
        className="mt-8 md:mt-0 w-36 md:w-full h-auto self-start"
      />
    </div>

    <dl className="mt-10 border-t border-border">
      {highlights.map((item) => (
        <div key={item.title} className="py-5 last:border-b-0 border-b border-border sm:grid sm:grid-cols-[12rem_1fr] sm:gap-6">
          <dt className="font-sans font-semibold">{item.title}</dt>
          <dd className="mt-1 sm:mt-0">{item.description}</dd>
        </div>
      ))}
    </dl>
  </section>
);

export default About;
