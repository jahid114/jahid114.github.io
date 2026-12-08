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
  <section id="education" className="py-16 lg:py-20 border-t border-border">
    <h2 className="text-3xl font-semibold">Education & certifications</h2>
    <p className="mt-2 max-w-[62ch] text-muted-foreground">Committed to staying current with industry best practices</p>

    <h3 className="mt-10 text-lg font-semibold">Education</h3>
    <ul className="mt-3 border-t border-border">
      {education.map((item) => (
        <li key={item.title} className="py-6 last:border-b-0 border-b border-border">
          <h4 className="text-xl font-semibold font-sans tracking-tight">{item.title}</h4>
          <p className="font-sans text-sm text-muted-foreground">
            {item.institution}, {item.period}, {item.grade}
          </p>
        </li>
      ))}
    </ul>

    <h3 className="mt-10 text-lg font-semibold">Certifications and training</h3>
    <ul className="mt-3 border-t border-border">
      {certifications.map((cert) => (
        <li key={cert.title} className="py-6 last:border-b-0 border-b border-border">
          <h4 className="text-lg font-semibold font-sans tracking-tight">
            {cert.link ? (
              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary underline-offset-4 hover:underline"
              >
                {cert.title}
              </a>
            ) : (
              cert.title
            )}
          </h4>
          <p className="font-sans text-sm text-muted-foreground">{cert.issuer}</p>
          <p className="mt-2 max-w-[62ch]">{cert.description}</p>
        </li>
      ))}
    </ul>
  </section>
);

export default Certifications;
