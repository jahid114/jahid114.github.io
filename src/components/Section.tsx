import type { ReactNode } from "react";

type Props = { id: string; title: string; description?: string; children: ReactNode };

// Shared frame so every section has the same rhythm: border, spacing, heading, optional one-liner.
const Section = ({ id, title, description, children }: Props) => (
  <section id={id} className="border-t border-border py-20 lg:py-28">
    <div className="mx-auto max-w-6xl px-6 lg:px-8">
      <header className="max-w-2xl">
        <h2 className="text-balance font-display text-3xl font-semibold sm:text-4xl">{title}</h2>
        {description && <p className="mt-3 text-muted-foreground text-pretty">{description}</p>}
      </header>
      <div className="mt-12">{children}</div>
    </div>
  </section>
);

export default Section;
