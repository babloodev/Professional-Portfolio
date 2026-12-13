import { HelpCircle } from "lucide-react";
import { faqs } from "@/data/faq";

// Plain, always-visible Q&A: the same text is in index.html as FAQPage JSON-LD.
export function Faq() {
  return (
    <div className="container mx-auto px-4 max-w-4xl">
      <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">
        <HelpCircle className="w-6 h-6" aria-hidden />
        Frequently asked questions
      </h2>
      <div className="grid md:grid-cols-2 gap-4">
        {faqs.map((item) => (
          <div key={item.q} className="rounded-xl border border-primary/10 bg-card/50 p-5">
            <h3 className="font-semibold mb-2">{item.q}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{item.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
