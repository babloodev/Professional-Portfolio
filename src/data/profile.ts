// Single source for contact details and public links.
// Values marked in portfolio-site/02-claims-to-confirm.md must be confirmed by Babloo before deploy.
export const profile = {
  name: "Babloo Kumar Sah",
  headline: "AI & Full-Stack Engineer",
  subheadline: "AI Agents, n8n, APIs & Test Automation",
  email: "bablooshahcse@gmail.com",
  // International format without "+", as wa.me requires.
  whatsappNumber: "917888632265",
  linkedin: "https://www.linkedin.com/in/bablooai/",
  github: "https://github.com/babloodev",
  calendly: "https://calendly.com/qa-babloo/15min",
  // Resume button is hidden for now (see Contact.tsx). Old link, kept for reference:
  // https://drive.google.com/file/d/1_9tAuxemwFD097EBrXLHprRjs_bTTx2f/view?usp=sharing
  availability: "Remote · 2 PM – 10 PM IST (UK/EU afternoons, US East mornings)",
  capacity: "I take one fixed-price project at a time, so it gets full attention.",
} as const;

export function whatsappUrl(message: string) {
  return `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function mailtoUrl(subject: string, body = "") {
  const params = new URLSearchParams({ subject, body });
  // URLSearchParams encodes spaces as "+", which some mail clients show literally.
  return `mailto:${profile.email}?${params.toString().replace(/\+/g, "%20")}`;
}
