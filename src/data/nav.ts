// Header and footer navigation. `id` is the section id on the home page.
export const NAV_ITEMS = [
  { id: "packages", label: "Pricing" },
  { id: "projects", label: "Projects" },
  { id: "services", label: "Services" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
] as const;

/** Every section on the page, in order, so scroll-spy knows when the reader is between nav items. */
export const SECTION_IDS = ["packages", "engagements", "projects", "services", "experience", "skills", "education", "faq", "contact"];

/** Sections without their own nav item light up the nav item they sit under. */
export const NAV_PARENT: Record<string, string> = { engagements: "packages", education: "skills" };
