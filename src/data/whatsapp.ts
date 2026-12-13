// Quick inquiry choices for the floating WhatsApp panel. Each has its own prefilled opening line.
export const WHATSAPP_INQUIRIES = [
  { id: "ai", label: "AI app or agent", line: "I'd like help building an AI app or AI agent." },
  { id: "automation", label: "Workflow automation", line: "I'd like help with a workflow automation (n8n, APIs or webhooks)." },
  { id: "fix", label: "Fix an AI-built app", line: "I need help fixing an app built with AI tools (Lovable, Bolt, Cursor or Replit)." },
  { id: "testing", label: "Testing before launch", line: "I'd like my app tested before launch (manual or Playwright)." },
  { id: "contract", label: "Freelance or contract role", line: "I'd like to discuss a freelance or remote contract role." },
  { id: "project", label: "Discuss a project", line: "I'd like to discuss a project." },
] as const;

export type InquiryId = (typeof WHATSAPP_INQUIRIES)[number]["id"];

export function buildWhatsAppMessage(inquiry: InquiryId, name: string, details: string) {
  const choice = WHATSAPP_INQUIRIES.find((i) => i.id === inquiry) ?? WHATSAPP_INQUIRIES[WHATSAPP_INQUIRIES.length - 1];
  const lines = [`Hi Babloo, I found your portfolio. ${choice.line}`];
  if (name.trim()) lines.push(`Name: ${name.trim()}`);
  lines.push(`Project details: ${details.trim()}`);
  return lines.join("\n");
}
