import { motion } from "framer-motion";
import {
  CircleCheck as CheckCircle2,
  Clock,
  Ban,
  Mail,
  MessageCircle,
  Handshake,
  ClipboardList,
  FlaskConical,
  PackageCheck,
  LifeBuoy,
} from "lucide-react";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { ease } from "@/lib/motion";
import { Badge } from "@/components/ui/badge";
import { offers, offerTerms } from "@/data/offers";
import { profile, whatsappUrl, mailtoUrl } from "@/data/profile";

const steps = [
  {
    icon: <ClipboardList className="w-5 h-5" />,
    title: "Scope in writing",
    text: "You share the problem and access. I reply with a fixed price, the scope, the exclusions and how we will check it is done.",
  },
  {
    icon: <FlaskConical className="w-5 h-5" />,
    title: "Build and test",
    text: "I fix or build it, then test the main paths and the failure cases before you see it.",
  },
  {
    icon: <PackageCheck className="w-5 h-5" />,
    title: "Handover",
    text: "You get the change, the test results and a short note on how it works and what to watch.",
  },
  {
    icon: <LifeBuoy className="w-5 h-5" />,
    title: "Optional care plan",
    text: "If you want, I look after what I delivered as APIs and credentials change, for a monthly fee.",
  },
];

export function Packages() {
  return (
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12 max-w-3xl mx-auto"
      >
        <span className="text-primary font-semibold tracking-wider uppercase text-sm">
          Fixed-price services
        </span>
        <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
          Clear scope, fixed price, tested before handover
        </h2>
        <p className="text-muted-foreground">
          Small, well-defined jobs you can start this week. Every delivery
          includes tests and a handover note. {profile.capacity}
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {offers.map((offer, index) => (
          <motion.div
            key={offer.id}
            id={`offer-${offer.id}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease }}
          >
            <SpotlightCard className="p-6 h-full flex flex-col backdrop-blur-sm">
              <div className="flex items-start justify-between gap-3 mb-2">
                <h3 className="text-xl font-bold">{offer.title}</h3>
                <div className="text-right shrink-0">
                  <span className="text-xs text-muted-foreground block">from</span>
                  <span className="text-2xl font-bold text-primary">
                    {offer.priceFrom}
                  </span>
                  {offer.priceNote && (
                    <span className="text-sm text-muted-foreground">
                      {" "}
                      {offer.priceNote}
                    </span>
                  )}
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-4">{offer.forWho}</p>

              <ul className="space-y-2 mb-4">
                {offer.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-cyan-500 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="text-xs space-y-1.5 mb-5 text-muted-foreground">
                <div>
                  <span className="font-semibold text-foreground">Scope: </span>
                  <span>{offer.scope}</span>
                </div>
                {offer.tier && (
                  <div>
                    <span className="font-semibold text-foreground">Bigger job: </span>
                    <span>{offer.tier}</span>
                  </div>
                )}
                <div className="flex items-start gap-1">
                  <Ban className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" aria-hidden />
                  <div>
                    <span className="font-semibold text-foreground">Not included: </span>
                    <span>{offer.notIncluded}</span>
                  </div>
                </div>
                <div className="flex items-start gap-1">
                  <Clock className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" aria-hidden />
                  <div>
                    <span className="sr-only">Timeline: </span>
                    <span>
                      {offer.timeline}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-auto grid grid-cols-2 gap-2">
                <a
                  href={whatsappUrl(
                    `Hi Babloo, I'm interested in "${offer.title}". Here's what I need: `
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm px-3 py-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
                  aria-label={`Ask about ${offer.title} on WhatsApp`}
                >
                  <MessageCircle className="w-4 h-4" aria-hidden />
                  WhatsApp
                </a>
                <a
                  href={mailtoUrl(
                    `Quote request: ${offer.title}`,
                    "Hi Babloo,\n\nWhat I need:\n\nTools / stack:\n\nDeadline:\n"
                  )}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-primary/40 hover:bg-primary/10 font-semibold text-sm px-3 py-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  aria-label={`Email a quote request for ${offer.title}`}
                >
                  <Mail className="w-4 h-4" aria-hidden />
                  Email
                </a>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}

        {/* Agency / white-label card fills the 6th grid slot */}
        <motion.div
          id="agencies"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, delay: 0.16, ease }}
        >
          <SpotlightCard className="p-6 h-full flex flex-col bg-gradient-to-br from-cyan-500/10 to-blue-600/10">
            <div className="flex items-center gap-2 mb-2">
              <Handshake className="w-6 h-6 text-primary" aria-hidden />
              <h3 className="text-xl font-bold">For agencies</h3>
            </div>
            <Badge variant="secondary" className="w-fit mb-4">
              White-label & subcontracting
            </Badge>
            <p className="text-sm text-muted-foreground mb-4">
              Overflow builds, fixes and test suites for your clients'
              automations and AI apps, delivered under your brand. I work to
              your scope and your tools, and I'm happy to sign an NDA.
            </p>
            <ul className="space-y-2 mb-5 text-sm">
              {[
                "n8n workflow fixes and builds",
                "API, webhook and LLM integrations",
                "Playwright and API test suites with CI",
                "Ongoing maintenance for delivered work",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-500 mt-0.5 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a
              href={mailtoUrl(
                "Agency partnership / white-label work",
                "Hi Babloo,\n\nAgency:\nType of work:\nTypical project size:\n"
              )}
              className="mt-auto inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-600 text-white font-semibold text-sm px-4 py-2.5 hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <Mail className="w-4 h-4" aria-hidden />
              Talk about partnering
            </a>
          </SpotlightCard>
        </motion.div>
      </div>

      {/* How I work */}
      <div className="mt-16" id="how-i-work">
        <h3 className="text-2xl font-bold text-center mb-8">How I work</h3>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((step, i) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.08, ease }}
              className="rounded-2xl border border-foreground/10 bg-card/50 p-5"
            >
              <div className="flex items-center gap-2 mb-2 text-primary">
                <span className="text-sm font-bold">{i + 1}</span>
                {step.icon}
                <span className="font-semibold text-foreground">{step.title}</span>
              </div>
              <p className="text-sm text-muted-foreground">{step.text}</p>
            </motion.li>
          ))}
        </ol>
        <ul className="mt-6 max-w-3xl mx-auto space-y-1.5 text-sm text-muted-foreground">
          {offerTerms.map((term) => (
            <li key={term} className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary/70 mt-0.5 flex-shrink-0" />
              <span>{term}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
