import { site } from "@/lib/site";

const Footer = () => (
  <footer className="border-t border-border">
    <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-10 text-sm text-muted-foreground lg:px-8">
      <p>
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </p>
      <a href="#hero" className="inline-flex min-h-11 items-center hover:text-foreground">
        Back to top
      </a>
    </div>
  </footer>
);

export default Footer;
