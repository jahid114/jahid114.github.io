import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

const contactLinks = [
  { href: "mailto:jahidctgcse@gmail.com", label: "jahidctgcse@gmail.com" },
  { href: "https://github.com/jahid114", label: "GitHub", external: true },
  { href: "https://linkedin.com/in/mdzaneaalamjahid", label: "LinkedIn", external: true },
];

const linkClass = "hover:text-primary underline-offset-4 hover:underline";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile bar */}
      <header className="lg:hidden sticky top-0 z-50 bg-background border-b border-border">
        <div className="flex items-center justify-between h-14 px-6">
          <a href="#hero" className="font-sans font-semibold">MD Zanea Alam Jahid</a>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 -mr-2"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
        {isOpen && (
          <nav className="px-6 pb-4 font-sans flex flex-col gap-3 border-t border-border pt-4">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setIsOpen(false)}>
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* Desktop rail */}
      <aside className="hidden lg:flex sticky top-0 h-screen flex-col justify-between border-r border-border px-8 py-12 font-sans">
        <div>
          <a href="#hero" className="block text-xl font-semibold leading-tight">
            MD Zanea
            <br />
            Alam Jahid
          </a>
          <p className="mt-2 text-sm text-muted-foreground">Senior Software Engineer</p>

          <nav className="mt-12 flex flex-col gap-2.5">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className={linkClass}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <ul className="flex flex-col gap-1.5 text-sm text-muted-foreground">
          {contactLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={linkClass}
                {...(link.external && { target: "_blank", rel: "noopener noreferrer" })}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </>
  );
};

export default Navbar;
