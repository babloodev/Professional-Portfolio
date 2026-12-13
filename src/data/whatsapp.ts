export const WHATSAPP_SERVICES = [
  "AI automation / AI agent",
  "Fixing an n8n workflow",
  "Fixing an app built with AI tools",
  "API or webhook integration",
  "Launch-readiness testing",
  "Full-stack web app",
  "Test automation (Playwright / API)",
  "Agency / white-label work",
  "Something else",
] as const;

// Lower-case only the first letter so acronyms such as "AI" and "API" keep their case.
function toSentenceMiddle(text: string) {
  return /^[A-Z]{2}/.test(text) ? text : text.charAt(0).toLowerCase() + text.slice(1);
}

export function buildWhatsAppMessage(service: string, name: string, details: string) {
  const lines = [
    `Hi Babloo, I found your portfolio and want help with ${toSentenceMiddle(service)}.`,
  ];
  if (name.trim()) lines.push(`Name: ${name.trim()}`);
  lines.push(`Project details: ${details.trim()}`);
  return lines.join("\n");
}
