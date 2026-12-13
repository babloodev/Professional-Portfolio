// Fixed-price offers. Source of truth: ai-revenue-factory/phase4/offers.md (Revenue Ops, 2026-12-13).
// Keep scope, timelines, acceptance and payment wording in line with that sheet.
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
  /** Higher tier, shown under the scope. */
  tier?: string;
}

export const offers: Offer[] = [
  {
    id: "workflow-fix",
    title: "Workflow Fix & Harden",
    priceFrom: "$99",
    forWho: "Your n8n workflow fails, duplicates or silently drops data.",
    includes: [
      "Root cause found and fixed",
      "Error handling: retry, then alert",
      "Duplicate protection where data is written",
      "Test-run log on sample data and a one-page note",
    ],
    scope: "1 n8n workflow, up to 10 nodes, in your existing accounts",
    tier: "$149 for 11–15 nodes",
    notIncluded: "New integrations or workflows, self-hosting, third-party API outages",
    timeline: "3–5 days",
  },
  {
    id: "ai-app-repair",
    title: "AI-Built App Repair",
    priceFrom: "$149",
    forWho: "Your Lovable, Bolt, Cursor or Replit app has a specific bug or broken flow.",
    includes: [
      "Bug reproduced and fixed in a branch",
      "An automated test that fails before and passes after",
      "Pull request with notes",
    ],
    scope: "1 bug or 1 flow · Node.js, Next.js/React, Python/FastAPI/Django, Supabase/PostgreSQL",
    tier: "$299 for up to 3 related bugs in one area",
    notIncluded: "Redesigns, new features, migrations, mobile-native code, security certification",
    timeline: "4–7 days",
  },
  {
    id: "integration",
    title: "API & Webhook Integration",
    priceFrom: "$199",
    forWho: "You need two systems connected: CRM, forms, payments, Slack, Sheets, Airtable.",
    includes: [
      "Authentication and field mapping",
      "Retries, duplicate protection and logging",
      "Signed webhooks where the source supports them",
      "Automated tests on sample payloads and a handover note",
    ],
    scope: "1 direction between 2 systems with documented APIs",
    tier: "$299 for two-way sync or one extra system",
    notIncluded: "Undocumented or scraped APIs, migrating over 1,000 historic records, custom UI",
    timeline: "1–2 weeks",
  },
  {
    id: "launch-readiness",
    title: "Launch-Readiness Test",
    priceFrom: "$149",
    forWho: "Your web app is about to launch, or just launched, and you want key flows checked.",
    includes: [
      "Up to 5 key user flows tested by hand",
      "Sign-up, sign-in and role-access checks",
      "Findings ranked by severity, with steps to reproduce",
    ],
    scope: "Staging or a test account only",
    tier: "$299 adds Playwright tests for the 5 flows, running in your CI",
    notIncluded: "Penetration or load testing, compliance claims, fixing what is found (quoted separately)",
    timeline: "4–7 days",
  },
  {
    id: "care-plan",
    title: "Automation Maintenance",
    priceFrom: "$79",
    priceNote: "/ month",
    forWho: "Keep a workflow or integration I delivered working as APIs and credentials change.",
    includes: [
      "Weekly run-log check",
      "Fixes after API or credential changes",
      "One small tweak and a short monthly note",
    ],
    scope: "1 workflow I delivered · up to 2 hours a month",
    tier: "$99 / month for a second workflow",
    notIncluded: "New builds, roll-over of unused hours, emergency response times",
    timeline: "Paid monthly in advance · cancel with 30 days' notice",
  },
];

export const offerTerms = [
  "Written scope and acceptance criteria agreed before work starts.",
  "Fixes are free until the agreed acceptance criteria pass; new requests after sign-off are quoted separately.",
  "14-day warranty after acceptance for defects in what I delivered.",
  "Marketplace clients pay through the platform. Direct clients: 100% upfront up to $150, or 50% upfront and 50% on acceptance for $151–299.",
  "No guaranteed results and no unlimited support: you get the agreed deliverables, tested against the agreed criteria.",
];
