// Only facts confirmed by Jahid belong here. Leave a field out rather than guess it.
const studies = [
  {
    title: "ATP Investment Platform",
    context: "Digiden IT, architect and technical lead",
    summary:
      "A platform that collects funds from the public and invests them in clients' short-term projects. Customers use a web app and a mobile app, and administrators manage customer investments from an admin panel.",
    role: "Gathered requirements, designed the data and infrastructure architecture, planned sprints and led delivery.",
    scope: [
      "Long-term investments and short-term, project-based investments, managed through the admin panel",
      "Customer web app in Next.js and mobile app in React Native, both served by one Spring Boot API",
      "Spring Security with JWT authentication, PostgreSQL through Spring Data JPA, MinIO for file storage",
      "Deployed on a VPS with nginx, Docker, Coolify and Dokploy",
    ],
    decision:
      "Profit is calculated by a time-based, dynamic engine that runs as a scheduled job. Every run recalculates from the start of the year, so re-running it always produces the same figures. The cost is more work per run later in the year, which is small at the current scale.",
    result: "Serves 500 to 1,000 customers.",
    stack: ["Java", "Spring Boot", "Spring Security", "Spring Data JPA", "PostgreSQL", "MinIO", "Next.js", "React Native", "Docker", "nginx"],
  },
  {
    title: "Construction ERP",
    context: "Digiden IT, architect",
    summary:
      "An ERP system for a construction business, covering finance, inventory, supplier and due management, day-to-day financial activity and overall project management.",
    role: "Gathered requirements and designed the data and infrastructure architecture.",
    scope: [
      "Finance, including day-to-day financial activity",
      "Inventory",
      "Suppliers and their dues",
      "Overall project management",
    ],
    stack: ["Java", "Spring Boot", "React", "PostgreSQL"],
  },
  {
    title: "Call Center Portal for American National",
    context: "All Generation Tech, sole application engineer",
    summary: "An MVP of the client's existing call center application, built on Unqork.",
    role: "Worked with the solution architect on the most complex parts of the application, and owned the Verification process and the Multi-call flow.",
    decision:
      "Designed the architecture of the Verification screen so it can adapt to any policy type in the future.",
    result:
      "MVP delivered in 3 weeks. The client then signed a new 3-month contract and later extended it by 4 months.",
    stack: ["Unqork", "JavaScript", "Nunjucks"],
  },
];

const CaseStudies = () => (
  <section id="work" className="py-16 lg:py-20 border-t border-border">
    <h2 className="text-3xl font-semibold">Selected work</h2>
    <p className="mt-2 max-w-[62ch] text-muted-foreground">
      Three systems I designed or led, and the decisions behind them.
    </p>

    <div className="mt-10 space-y-14">
      {studies.map((study) => (
        <article key={study.title}>
          <h3 className="text-2xl font-semibold">{study.title}</h3>
          <p className="font-sans text-sm text-muted-foreground">{study.context}</p>
          <p className="mt-4 max-w-[62ch]">{study.summary}</p>

          <dl className="mt-6 border-t border-border">
            {[
              { label: "My role", body: study.role },
              {
                label: "Scope",
                body: study.scope && (
                  <ul className="list-disc pl-5 space-y-1 marker:text-muted-foreground">
                    {study.scope.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ),
              },
              { label: "Key decision", body: study.decision },
              { label: "Result", body: study.result },
              { label: "Stack", body: study.stack.join(", ") },
            ]
              .filter((row) => row.body)
              .map((row) => (
                <div
                  key={row.label}
                  className="py-4 last:border-b-0 border-b border-border sm:grid sm:grid-cols-[9rem_1fr] sm:gap-6"
                >
                  <dt className="font-sans font-semibold">{row.label}</dt>
                  <dd className="mt-1 sm:mt-0 max-w-[62ch]">{row.body}</dd>
                </div>
              ))}
          </dl>
        </article>
      ))}
    </div>
  </section>
);

export default CaseStudies;
