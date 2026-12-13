import { motion } from "framer-motion";
import { Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { BrandLockup } from "@/components/brand/BrandMark";
import { profile, whatsappUrl } from "@/data/profile";
import { scrollToId } from "@/hooks/use-scroll-spy";
import { ease } from "@/lib/motion";
import caseStudies from "@/content/case-studies.json";

const SECTIONS = [
  { id: "packages", label: "Pricing" },
  { id: "engagements", label: "Ways to work together" },
  { id: "projects", label: "Projects" },
  { id: "services", label: "Custom projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
];

const SOCIAL = [
  { href: profile.linkedin, label: "LinkedIn", icon: Linkedin },
  { href: profile.github, label: "GitHub", icon: Github },
  { href: `mailto:${profile.email}`, label: "Email", icon: Mail },
  { href: whatsappUrl("Hi Babloo, I found your portfolio and want to discuss a project.\nProject details: "), label: "WhatsApp", icon: MessageCircle },
];

export function SiteFooter() {
  return (
    <motion.footer
      className="border-t border-foreground/10 bg-background/60 backdrop-blur"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease }}
    >
      <div className="container mx-auto grid gap-10 px-4 py-12 md:grid-cols-[1.3fr_1fr_1fr]">
        <div className="space-y-4">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollToId("top");
            }}
            className="inline-block rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-primary"
            aria-label="Babloo, back to top"
          >
            <BrandLockup animated={false} />
          </a>
          <p className="max-w-sm text-sm text-muted-foreground">
            {profile.name} · {profile.headline}. AI agents, automations, API integrations, full-stack apps and test
            automation for startups, small businesses and agencies. Remote, worldwide.
          </p>
          <ul className="flex gap-2">
            {SOCIAL.map((s) => (
              <li key={s.label}>
                <motion.a
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={s.label}
                  whileHover={{ y: -2 }}
                  className="glass flex h-10 w-10 items-center justify-center rounded-full text-foreground/80 outline-none transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <s.icon className="h-4 w-4" aria-hidden />
                </motion.a>
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="Footer">
          <p className="mb-3 text-sm font-semibold">On this page</p>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-muted-foreground">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToId(s.id);
                  }}
                  className="transition-colors hover:text-primary"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="mb-3 text-sm font-semibold">Case studies</p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {caseStudies.map((c) => (
              <li key={c.slug}>
                <a href={`/projects/${c.slug}/`} className="transition-colors hover:text-primary">
                  {c.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-foreground/10">
        <p className="container mx-auto px-4 py-5 text-center text-xs text-muted-foreground">
          © 2026 {profile.name} · {profile.email} · Designed and built by Babloo
        </p>
      </div>
    </motion.footer>
  );
}
