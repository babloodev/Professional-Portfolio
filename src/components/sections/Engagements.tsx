import { motion } from "framer-motion";
import { Briefcase, CalendarClock, Handshake, Lightbulb, Repeat, Rocket } from "lucide-react";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { ease } from "@/lib/motion";
import { mailtoUrl, whatsappUrl } from "@/data/profile";

// Ways to hire. Prices appear only where the site already publishes them (fixed-price services and maintenance).
const MODELS = [
  {
    icon: Rocket,
    title: "Fixed-price projects",
    text: "A clear, small job with a written scope, a fixed price and acceptance criteria. Good for a first project.",
    meta: "From $99 · see pricing above",
  },
  {
    icon: Briefcase,
    title: "Remote contract",
    text: "Part-time contract work on your product: AI features, integrations, full-stack work and test automation.",
    meta: "Hourly or monthly · quoted after a short call",
  },
  {
    icon: CalendarClock,
    title: "Dedicated remote engineer",
    text: "A steady block of my week for one team, with shared tools, standups and a predictable delivery rhythm.",
    meta: "Monthly · 2 PM – 10 PM IST overlap",
  },
  {
    icon: Repeat,
    title: "Retainers",
    text: "Upkeep and small improvements for workflows, integrations and apps I delivered, so they keep working.",
    meta: "From $79 / month",
  },
  {
    icon: Handshake,
    title: "Agency subcontracting",
    text: "White-label builds, fixes and test suites for your clients, under your brand and process. NDA welcome.",
    meta: "Per project or monthly",
  },
  {
    icon: Lightbulb,
    title: "AI consulting",
    text: "A focused session to plan an AI feature, review an agent or RAG design, or decide what to automate first.",
    meta: "Quoted per session",
  },
];

export function Engagements() {
  return (
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, ease }}
        className="mx-auto mb-10 max-w-3xl text-center"
      >
        <span className="text-sm font-semibold uppercase tracking-wider text-primary">Ways to work together</span>
        <h2 className="mt-2 text-3xl font-bold md:text-4xl">From a one-off fix to a <span className="whitespace-nowrap">long-term</span> remote partnership</h2>
        <p className="mt-4 text-muted-foreground">
          Start small with a fixed-price task, then keep working together on a contract, a retainer or a dedicated
          monthly engagement.
        </p>
      </motion.div>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {MODELS.map((m, i) => (
          <motion.li
            key={m.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: (i % 3) * 0.07, ease }}
          >
            <SpotlightCard className="flex h-full flex-col p-5">
              <div className="mb-3 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/15 to-blue-600/15 text-primary">
                  <m.icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="text-lg font-semibold">{m.title}</h3>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">{m.text}</p>
              <p className="mt-auto pt-4 text-xs font-medium text-foreground/80">{m.meta}</p>
            </SpotlightCard>
          </motion.li>
        ))}
      </ul>

      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <a
          href={whatsappUrl("Hi Babloo, I found your portfolio and would like to discuss a longer-term or contract engagement.\nProject details: ")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
        >
          Discuss a contract on WhatsApp
        </a>
        <a
          href={mailtoUrl("Contract / long-term engagement", "Hi Babloo,\n\nCompany:\nWhat you would work on:\nHours per week or month:\nStart date:\n")}
          className="inline-flex items-center justify-center rounded-xl border border-foreground/15 px-5 py-3 text-sm font-semibold transition-colors hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          Email about a contract
        </a>
      </div>
    </div>
  );
}
