import { ArrowUpRight } from "lucide-react";
import Section from "@/components/Section";

const education = [
  {
    title: "B.Sc. in Computer Science & Engineering",
    institution: "Chittagong University of Engineering & Technology",
    period: "2018 – 2023",
    grade: "CGPA 3.41",
  },
  {
    title: "H.S.C. in Science",
    institution: "Chittagong College",
    period: "2015 – 2017",
    grade: "GPA 5.00",
  },
];

const certifications = [
  {
    title: "Java Spring Framework 6 with Spring Boot 3",
    issuer: "Udemy, 2024",
    description: "Comprehensive course covering Java, Spring 6, Spring Boot 3, JDBC, JPA, Security, Docker and Microservices",
  },
  {
    title: "Node.js, Express, MongoDB & More: The Complete Bootcamp",
    issuer: "Udemy, 2022",
    description:
      "The modern back-end stack: Node, Express, MongoDB and Mongoose, built through a real-world RESTful API and web app with authentication, security and payments",
  },
  {
    title: "JavaScript (Basic)",
    issuer: "HackerRank, 2022",
    description: "Functions, Currying, Hoisting, Scope, Inheritance, Events and Error Handling",
    link: "https://www.hackerrank.com/certificates/2f25c2e5dbdb",
  },
  {
    title: "Python (Basic)",
    issuer: "HackerRank, 2023",
    description: "Scalar Types, Operators, Control Flow, Strings, Collections, Modularity, Objects and Classes",
    link: "https://www.hackerrank.com/certificates/8e3207502dc4",
  },
  {
    title: "InsureMo training program",
    issuer: "AGT partnership program",
    description: "4 learning paths and more than 30 courses on the InsureMo platform",
  },
];

const Certifications = () => (
  <Section id="education" title="Education & certifications" description="Committed to staying current with industry best practices">
    <div className="grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
      <div>
        <h3 className="font-display text-lg font-semibold">Education</h3>
        <ul className="mt-4 border-t border-border">
          {education.map((item) => (
            <li key={item.title} className="border-b border-border py-6">
              <p className="font-display text-xl font-semibold text-balance">{item.title}</p>
              <p className="mt-1 text-muted-foreground">{item.institution}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {item.period}, {item.grade}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="font-display text-lg font-semibold">Certifications and training</h3>
        <ul className="mt-4 border-t border-border">
          {certifications.map((cert) => {
            const body = (
              <>
                <span className="flex items-start justify-between gap-4">
                  <span className="font-display text-lg font-semibold text-balance">{cert.title}</span>
                  {cert.link && (
                    <ArrowUpRight
                      className="mt-1 h-5 w-5 shrink-0 text-muted-foreground transition-colors group-hover:text-signal"
                      aria-hidden
                    />
                  )}
                </span>
                <span className="mt-1 block text-sm text-muted-foreground">{cert.issuer}</span>
                <span className="mt-2 block max-w-[62ch] text-muted-foreground text-pretty">{cert.description}</span>
              </>
            );
            return (
              <li key={cert.title} className="border-b border-border">
                {cert.link ? (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block py-6 transition-colors hover:bg-muted/50 md:-mx-4 md:px-4"
                  >
                    {body}
                    <span className="sr-only"> (opens certificate)</span>
                  </a>
                ) : (
                  <div className="py-6 md:-mx-4 md:px-4">{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  </Section>
);

export default Certifications;
