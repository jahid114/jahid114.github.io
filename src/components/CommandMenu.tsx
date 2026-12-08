import { useEffect } from "react";
import { useTheme } from "next-themes";
import { ArrowUpRight, Copy, Github, Linkedin, Mail, MoonStar } from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { copyEmail, goTo, sections, site } from "@/lib/site";

type Props = { open: boolean; onOpenChange: (open: boolean) => void };

const CommandMenu = ({ open, onOpenChange }: Props) => {
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  const run = (action: () => void) => () => {
    onOpenChange(false);
    action();
  };
  const openLink = (href: string) => () => window.open(href, "_blank", "noopener,noreferrer");

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Jump to a section or run an action" />
      <CommandList>
        <CommandEmpty>No results.</CommandEmpty>
        <CommandGroup heading="Go to">
          {sections.map((s) => (
            <CommandItem key={s.id} value={`go ${s.label}`} onSelect={run(() => goTo(s.id))}>
              <ArrowUpRight className="mr-2 h-4 w-4" />
              {s.label}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Actions">
          <CommandItem value="copy email" onSelect={run(copyEmail)}>
            <Copy className="mr-2 h-4 w-4" />
            Copy email
          </CommandItem>
          <CommandItem value="send email" onSelect={run(() => (window.location.href = `mailto:${site.email}`))}>
            <Mail className="mr-2 h-4 w-4" />
            Send an email
          </CommandItem>
          <CommandItem value="open github" onSelect={run(openLink(site.github))}>
            <Github className="mr-2 h-4 w-4" />
            Open GitHub
          </CommandItem>
          <CommandItem value="open linkedin" onSelect={run(openLink(site.linkedin))}>
            <Linkedin className="mr-2 h-4 w-4" />
            Open LinkedIn
          </CommandItem>
          <CommandItem value="toggle theme" onSelect={run(() => setTheme(resolvedTheme === "dark" ? "light" : "dark"))}>
            <MoonStar className="mr-2 h-4 w-4" />
            Switch to {resolvedTheme === "dark" ? "light" : "dark"} theme
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
};

export default CommandMenu;
