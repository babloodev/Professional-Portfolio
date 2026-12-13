import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import { faqs } from "@/data/faq";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/utils";

// Accordion whose answers stay in the DOM (only visually collapsed), so the text that
// search engines and the FAQPage JSON-LD see is the same as what readers can open.
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="container mx-auto max-w-4xl px-4">
      <div className="mb-8">
        <span className="text-sm font-semibold uppercase tracking-wider text-primary">FAQ</span>
        <h2 className="mt-2 flex items-center gap-2 text-3xl font-bold md:text-4xl">
          <HelpCircle className="h-7 w-7" aria-hidden />
          Frequently asked questions
        </h2>
      </div>
      <ul className="divide-y divide-foreground/10 overflow-hidden rounded-2xl border border-foreground/10 bg-card/50 backdrop-blur-sm">
        {faqs.map((item, i) => {
          const isOpen = open === i;
          const panelId = `faq-panel-${i}`;
          const buttonId = `faq-button-${i}`;
          return (
            <li key={item.q} className="faq-item">
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold outline-none transition-colors hover:bg-foreground/[0.03] focus-visible:bg-foreground/[0.04] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
                >
                  <span className="faq-q">{item.q}</span>
                  <ChevronDown
                    className={cn("h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-300", isOpen && "rotate-180 text-primary")}
                    aria-hidden
                  />
                </button>
              </h3>
              <motion.div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                initial={false}
                animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                transition={{ duration: 0.35, ease }}
                className="overflow-hidden"
                {...(isOpen ? {} : ({ inert: "" } as Record<string, string>))}
              >
                <p className="faq-a px-5 pb-5 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
              </motion.div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
