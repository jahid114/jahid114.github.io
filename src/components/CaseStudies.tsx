import Section from "@/components/Section";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Only facts confirmed by Jahid belong here. Leave a field out rather than guess it.
const studies = [
  {
    id: "atp",
    tab: "ATP Investment Platform",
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
    id: "erp",
    tab: "Construction ERP",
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
    id: "call-center",
    tab: "Call Center Portal",
    title: "Call Center Portal for American National",
    context: "All Generation Tech, sole application engineer",
    summary: "An MVP of the client's existing call center application, built on Unqork.",
    role: "Worked with the solution architect on the most complex parts of the application, and owned the Verification process and the Multi-call flow.",
    decision: "Designed the architecture of the Verification screen so it can adapt to any policy type in the future.",
    result: "MVP delivered in 3 weeks. The client then signed a new 3-month contract and later extended it by 4 months.",
    stack: ["Unqork", "JavaScript", "Nunjucks"],
  },
];

const Fact = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div>
    <dt className="font-display text-sm font-semibold">{label}</dt>
    <dd className="mt-2 text-muted-foreground">{children}</dd>
  </div>
);

const CaseStudies = () => (
  <Section id="work" title="Selected work" description="Three systems I designed or led, and the decisions behind them.">
    <Tabs defaultValue="atp">
      <TabsList className="h-auto w-full justify-start gap-1 overflow-x-auto rounded-full border border-border bg-card p-1 sm:w-auto sm:inline-flex">
        {studies.map((s) => (
          <TabsTrigger
            key={s.id}
            value={s.id}
            className="min-h-11 shrink-0 rounded-full px-5 text-sm text-muted-foreground transition-colors data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-none"
          >
            {s.tab}
          </TabsTrigger>
        ))}
      </TabsList>

      {studies.map((s) => (
        <TabsContent key={s.id} value={s.id} className="mt-6 focus-visible:ring-0 focus-visible:ring-offset-0">
          <article className="panel grid gap-10 p-6 sm:p-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
            <div>
              <h3 className="text-balance font-display text-3xl font-semibold">{s.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{s.context}</p>
              <p className="mt-6 max-w-[60ch] text-pretty">{s.summary}</p>

              {s.decision && (
                <div className="mt-8 border-l-2 border-primary pl-5">
                  <p className="font-display text-sm font-semibold">Key decision</p>
                  <p className="mt-2 max-w-[60ch] text-muted-foreground text-pretty">{s.decision}</p>
                </div>
              )}
              {s.result && (
                <div className="mt-8">
                  <p className="font-display text-sm font-semibold">Result</p>
                  <p className="mt-2 max-w-[60ch] text-muted-foreground text-pretty">{s.result}</p>
                </div>
              )}
            </div>

            <dl className="space-y-7 lg:border-l lg:border-border lg:pl-10">
              <Fact label="My role">{s.role}</Fact>
              {s.scope && (
                <Fact label="Scope">
                  <ul className="space-y-2">
                    {s.scope.map((item) => (
                      <li key={item} className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:h-1 before:w-1 before:rounded-full before:bg-muted-foreground">
                        {item}
                      </li>
                    ))}
                  </ul>
                </Fact>
              )}
              <Fact label="Stack">
                <ul className="flex flex-wrap gap-2">
                  {s.stack.map((item) => (
                    <li key={item} className="chip">
                      {item}
                    </li>
                  ))}
                </ul>
              </Fact>
            </dl>
          </article>
        </TabsContent>
      ))}
    </Tabs>
  </Section>
);

export default CaseStudies;
