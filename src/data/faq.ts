// Visible FAQ. The build step (scripts/build-static-pages.mjs) writes the same questions and
// answers into dist/index.html as FAQPage JSON-LD and into the no-JS fallback, so they never drift.
import data from "@/content/faq.json";

export const faqs: { q: string; a: string }[] = data;
