const details = [
  { label: "Email", value: "jahidctgcse@gmail.com", href: "mailto:jahidctgcse@gmail.com" },
  { label: "Location", value: "Chittagong, Bangladesh" },
  { label: "GitHub", value: "github.com/jahid114", href: "https://github.com/jahid114", external: true },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/mdzaneaalamjahid",
    href: "https://linkedin.com/in/mdzaneaalamjahid",
    external: true,
  },
];

const Contact = () => (
  <section id="contact" className="py-16 lg:py-20 border-t border-border">
    <h2 className="text-3xl font-semibold">Contact</h2>
    <p className="mt-2 max-w-[62ch] text-muted-foreground">
      I'm currently open to senior engineering positions. Feel free to reach out if you'd like to discuss
      opportunities or collaborations.
    </p>

    <dl className="mt-10 border-t border-border">
      {details.map((item) => (
        <div key={item.label} className="py-4 last:border-b-0 border-b border-border sm:grid sm:grid-cols-[12rem_1fr] sm:gap-6">
          <dt className="font-sans font-semibold">{item.label}</dt>
          <dd className="break-all sm:break-normal">
            {item.href ? (
              <a
                href={item.href}
                className="text-primary underline underline-offset-4"
                {...(item.external && { target: "_blank", rel: "noopener noreferrer" })}
              >
                {item.value}
              </a>
            ) : (
              item.value
            )}
          </dd>
        </div>
      ))}
    </dl>
  </section>
);

export default Contact;
