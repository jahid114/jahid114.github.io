import { useEffect, useState } from "react";
import { Menu, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import CommandMenu from "@/components/CommandMenu";
import ThemeToggle from "@/components/ThemeToggle";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";
import { goTo, sections } from "@/lib/site";

const navLinks = sections.filter((s) => s.id !== "contact");

const Navbar = () => {
  const active = useActiveSection(["hero", ...sections.map((s) => s.id)]);
  const [scrolled, setScrolled] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const shortcut = /Mac|iPhone|iPad/.test(navigator.platform) ? "⌘K" : "Ctrl K";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 border-b transition-colors duration-200",
          scrolled ? "border-border bg-background/80 backdrop-blur-xl" : "border-transparent",
        )}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6 lg:px-8">
          <a href="#hero" className="flex items-center gap-2.5 font-display text-lg font-semibold" aria-label="Jahid, back to top">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">
              MZ
            </span>
            <span className="hidden sm:inline">Jahid</span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={active === link.id ? "true" : undefined}
                className={cn(
                  "rounded-full px-3.5 py-2 text-sm transition-colors duration-200",
                  active === link.id
                    ? "bg-muted font-medium text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="hidden h-10 items-center gap-2.5 rounded-full border border-border bg-card px-3.5 text-sm text-muted-foreground transition-colors hover:text-foreground md:flex"
              aria-label="Open command menu"
            >
              <Search className="h-4 w-4" />
              Search
              <kbd className="rounded-md border border-border bg-muted px-1.5 py-0.5 text-xs font-medium">{shortcut}</kbd>
            </button>
            <Button
              variant="ghost"
              size="icon"
              className="h-11 w-11 rounded-full md:hidden"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command menu"
            >
              <Search className="h-[1.15rem] w-[1.15rem]" />
            </Button>
            <ThemeToggle />
            <Button asChild className="ml-1 hidden rounded-full lg:inline-flex">
              <a href="#contact">Contact</a>
            </Button>

            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="h-11 w-11 rounded-full lg:hidden" aria-label="Open menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72">
                <SheetTitle className="font-display">Menu</SheetTitle>
                <SheetDescription className="sr-only">Jump to a section</SheetDescription>
                <nav aria-label="Mobile" className="mt-8 flex flex-col">
                  {sections.map((s) => (
                    <a
                      key={s.id}
                      href={`#${s.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        setMenuOpen(false);
                        setTimeout(() => goTo(s.id), 150);
                      }}
                      className={cn(
                        "flex min-h-12 items-center border-b border-border text-lg",
                        active === s.id ? "font-medium text-foreground" : "text-muted-foreground",
                      )}
                    >
                      {s.label}
                    </a>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <CommandMenu open={paletteOpen} onOpenChange={setPaletteOpen} />
    </>
  );
};

export default Navbar;
