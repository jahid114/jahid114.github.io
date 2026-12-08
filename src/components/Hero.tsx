// The ATP Investment Platform shape: web and mobile clients, one Spring Boot API (behind nginx), PostgreSQL and MinIO.
// The paths draw once on load, then stay still.
const Node = ({ x, y, w, name, role }: { x: number; y: number; w: number; name: string; role: string }) => (
  <g>
    <rect x={x} y={y} width={w} height={64} rx={2} className="fill-card stroke-foreground" strokeWidth={1} />
    <text x={x + 14} y={y + 28} className="fill-foreground font-sans" fontSize={16} fontWeight={600}>
      {name}
    </text>
    <text x={x + 14} y={y + 48} className="fill-muted-foreground font-sans" fontSize={13}>
      {role}
    </text>
  </g>
);

const rules = ["M120 62H155V142H190", "M120 222H155V142", "M320 142H355V62H390", "M355 142V222H390"];
const delays = ["0s", "0.5s", "1.1s", "1.6s"];

const Hero = () => (
  <section id="hero" className="pt-14 pb-16 lg:pt-24 lg:pb-20">
    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05]">MD Zanea Alam Jahid</h1>
    <p className="mt-3 font-sans text-xl text-primary font-medium">Senior Software Engineer</p>

    <p className="mt-8 max-w-[62ch]">
      I design and lead the delivery of business systems: investment, ERP and e-commerce platforms built mainly on
      Spring Boot and React, and deployed on infrastructure I run myself. I work as a solution architect and
      technical lead on consulting projects.
    </p>
    <p className="mt-4 max-w-[62ch] text-muted-foreground">
      4 years of experience across 5 companies, on employer, consulting and solo projects.
    </p>

    <p className="mt-8 font-sans flex gap-6">
      <a href="#contact" className="font-semibold text-primary underline underline-offset-4">Let's connect</a>
      <a href="#work" className="underline underline-offset-4 hover:text-primary">View selected work</a>
    </p>

    <svg
      viewBox="0 0 520 262"
      role="img"
      aria-label="Architecture sketch: Next.js and React Native clients call a Spring Boot API behind nginx, which uses PostgreSQL and MinIO."
      className="mt-14 w-full max-w-xl h-auto"
    >
      {rules.map((d) => (
        <path key={d} d={d} fill="none" className="stroke-border" strokeWidth={2} />
      ))}
      {rules.map((d, i) => (
        <path
          key={d}
          d={d}
          pathLength={1}
          fill="none"
          className="trace stroke-primary"
          strokeWidth={2}
          style={{ animationDelay: delays[i] }}
        />
      ))}
      <circle cx={390} cy={62} r={4} className="trace-end fill-primary" style={{ animationDelay: "1.9s" }} />
      <circle cx={390} cy={222} r={4} className="trace-end fill-primary" style={{ animationDelay: "2.4s" }} />

      <Node x={0} y={30} w={120} name="Next.js" role="web app" />
      <Node x={0} y={190} w={120} name="React Native" role="mobile app" />
      <Node x={190} y={110} w={130} name="Spring Boot" role="API, behind nginx" />
      <Node x={390} y={30} w={130} name="PostgreSQL" role="data" />
      <Node x={390} y={190} w={130} name="MinIO" role="file storage" />
    </svg>
  </section>
);

export default Hero;
