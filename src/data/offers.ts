// Fixed-price offers (Phase 4). Prices, timelines and terms must be confirmed by Babloo before deploy.
export interface Offer {
  id: string;
  title: string;
  priceFrom: string;
  priceNote?: string;
  forWho: string;
  includes: string[];
  scope: string;
  notIncluded: string;
  timeline: string;
  revisions: string;
}

export const offers: Offer[] = [
  {
    id: "workflow-fix",
    title: "Workflow Fix & Harden",
    priceFrom: "$99",
    forWho: "Your n8n, Make or Zapier workflow fails, or silently drops data.",
    includes: [
      "Root cause found and fixed",
      "Error branch, retries and duplicate protection",
      "Failure alert to email or Slack",
      "Test-run log and a one-page handover note",
    ],
    scope: "1 workflow, up to 15 steps, in your existing accounts",
    notIncluded: "New integrations, new workflows, paid tool costs",
    timeline: "2–3 working days",
    revisions: "1 revision round",
  },
  {
    id: "ai-app-repair",
    title: "AI-Built App Repair",
    priceFrom: "$149",
    forWho: "Your Lovable, Bolt, Cursor or Replit app breaks in one key flow.",
    includes: [
      "Bug reproduced and root cause explained",
      "Fix in your repo as a pull request",
      "An automated regression test for the fixed flow",
      "Notes on related risks I noticed",
    ],
    scope: "1 bug or 1 broken flow · Node.js/Next.js/React or Python/FastAPI/Django",
    notIncluded: "Redesigns, new features, database migrations",
    timeline: "3–5 working days",
    revisions: "1 revision round",
  },
  {
    id: "integration",
    title: "API & Webhook Integration",
    priceFrom: "$199",
    forWho: "You need two systems talking: CRM, forms, payments, Slack, your own API.",
    includes: [
      "Working integration with authentication",
      "Retries, logging and duplicate-safe webhooks",
      "Automated tests for the main paths",
      "Setup and handover document",
    ],
    scope: "2 systems, 1 direction, documented APIs",
    notIncluded: "Undocumented APIs, two-way sync, third-party API fees",
    timeline: "5–7 working days",
    revisions: "1 revision round",
  },
  {
    id: "launch-readiness",
    title: "Launch-Readiness Test",
    priceFrom: "$149",
    forWho: "You're about to launch a web or AI app and want the key flows checked first.",
    includes: [
      "Test plan for up to 5 critical flows",
      "Playwright checks for those flows, runnable again later",
      "Login, roles and data-access checks",
      "Bug report with steps, severity and screenshots, plus one retest",
    ],
    scope: "1 web app on a staging environment, up to 5 flows",
    notIncluded: "Penetration testing, compliance sign-off, large load tests",
    timeline: "3–5 working days",
    revisions: "1 retest after your fixes",
  },
  {
    id: "care-plan",
    title: "Automation Care Plan",
    priceFrom: "$79",
    priceNote: "/ month",
    forWho: "Keep the automations I delivered working as APIs and tools change.",
    includes: [
      "Monthly health check of delivered workflows",
      "Fixes for breakages and expired credentials",
      "Short monthly report",
    ],
    scope: "Workflows I built or fixed for you · up to 2 hours a month",
    notIncluded: "New builds (quoted separately), 24/7 on-call",
    timeline: "Monthly, cancel any time",
    revisions: "—",
  },
];

export const offerTerms = [
  "Fixed price and written scope agreed before work starts.",
  "Payment through the hiring platform, or agreed milestones for direct clients.",
  "No unlimited support and no guaranteed business results: you get the agreed deliverables, tested.",
  "Bigger or custom work is quoted after a short call.",
];
