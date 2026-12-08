import { toast } from "sonner";

// One source for contact details and navigation, shared by the nav bar, command palette and contact section.
export const site = {
  name: "MD Zanea Alam Jahid",
  email: "jahidctgcse@gmail.com",
  github: "https://github.com/jahid114",
  linkedin: "https://linkedin.com/in/mdzaneaalamjahid",
  location: "Chittagong, Bangladesh",
};

export const sections = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export const goTo = (id: string) => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  history.replaceState(null, "", `#${id}`);
};

export const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText(site.email);
    toast.success("Email copied");
    return true;
  } catch {
    toast.error(`Could not copy. Email: ${site.email}`);
    return false;
  }
};
