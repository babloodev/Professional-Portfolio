import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight, Terminal, Shield, Code as Code2, Database, Brain, Layers, Search, Cpu, Bot, Workflow, Plug, Sparkles, MousePointer2, Rocket,
} from "lucide-react";
import { profile } from "@/data/profile";
import { NeuralField } from "@/components/hero/NeuralField";
import { AgentTerminal } from "@/components/hero/AgentTerminal";
import { scrollToId } from "@/hooks/use-scroll-spy";
import { ease } from "@/lib/motion";

interface AboutProps {
  onOpenWizard?: () => void;
}

const TECH = [
  { icon: Brain, label: "LLMs", color: "text-violet-500 dark:text-violet-400" },
  { icon: Bot, label: "AI Agents", color: "text-fuchsia-500 dark:text-fuchsia-400" },
  { icon: Search, label: "RAG", color: "text-blue-500 dark:text-blue-400" },
  { icon: Workflow, label: "n8n", color: "text-rose-500 dark:text-rose-400" },
  { icon: Plug, label: "APIs & Webhooks", color: "text-teal-600 dark:text-teal-400" },
  { icon: Code2, label: "React / Next.js", color: "text-cyan-600 dark:text-cyan-400" },
  { icon: Terminal, label: "Node.js", color: "text-green-600 dark:text-green-400" },
  { icon: Cpu, label: "Python / FastAPI", color: "text-yellow-600 dark:text-yellow-300" },
  { icon: Database, label: "PostgreSQL / Supabase", color: "text-indigo-500 dark:text-indigo-400" },
  { icon: Layers, label: "Docker", color: "text-sky-600 dark:text-sky-300" },
  { icon: MousePointer2, label: "Cursor AI", color: "text-indigo-500 dark:text-indigo-300" },
  { icon: Rocket, label: "Google Antigravity", color: "text-red-500 dark:text-red-400" },
  { icon: Shield, label: "Playwright", color: "text-orange-500 dark:text-orange-400" },
];

const ENGAGEMENTS = ["Freelance projects", "Remote contracts", "Retainers", "Agency white-label"];

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

export function About({ onOpenWizard }: AboutProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const orbY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fieldOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);
  // Scroll-linked parallax only where there is a mouse: on phones it adds work to every scroll frame.
  const [touch] = useState(() => typeof window !== "undefined" && window.matchMedia("(max-width: 767px), (pointer: coarse)").matches);

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16 md:pt-32"
      style={{ backgroundColor: "hsl(var(--hero-bg))" }}
    >
      {/* Background: grid, ambient orbs, neural field */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div
          className="absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_75%)]"
          style={{
            backgroundImage:
              "linear-gradient(to right, hsl(var(--hero-grid-color)) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--hero-grid-color)) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        <motion.div style={touch ? undefined : { y: orbY }} className="absolute inset-0">
          <div className="hero-orb hero-orb--cyan absolute -left-[13rem] -top-[4rem] h-[640px] w-[640px]" />
          <div className="hero-orb hero-orb--blue absolute right-[-14rem] top-[calc(33%-7.5rem)] h-[700px] w-[700px]" />
          <div className="hero-orb hero-orb--violet absolute bottom-[-15.5rem] left-[calc(33%-7.5rem)] h-[620px] w-[620px]" />
        </motion.div>
      </div>
      <motion.div className="absolute inset-0" style={touch ? undefined : { opacity: fieldOpacity }}>
        <NeuralField className="h-full w-full" />
      </motion.div>

      <div className="container relative z-10 mx-auto grid items-center gap-14 px-4 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          className="space-y-7 text-left"
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09 } } }}
        >
          <motion.button
            variants={item}
            type="button"
            onClick={() => scrollToId("contact")}
            className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium outline-none transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Available for freelance &amp; remote contract work
          </motion.button>

          {/* H1 animates position only, never opacity, so it paints immediately for LCP */}
          <motion.h1
            initial={{ y: 18 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="text-[2.6rem] font-bold leading-[1.04] tracking-tight sm:text-5xl lg:text-[4.1rem]"
            style={{ color: "hsl(var(--hero-text-primary))" }}
          >
            <span className="bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 bg-clip-text text-transparent">AI</span>{" "}
            &amp; <span className="whitespace-nowrap">Full-Stack</span> Engineer
            <span className="mt-4 block text-xl font-semibold leading-snug tracking-tight sm:text-2xl lg:text-[1.9rem]" style={{ color: "hsl(var(--hero-text-secondary))" }}>
              {profile.subheadline}
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="max-w-2xl text-lg leading-relaxed md:text-xl"
            style={{ color: "hsl(var(--hero-text-secondary))" }}
          >
            With 7+ years across AI, full-stack development and QA automation, I build and fix{" "}
            <span className="font-semibold" style={{ color: "hsl(var(--hero-text-primary))" }}>
              AI agents, workflow automations, API integrations and full-stack apps
            </span>{" "}
            for startups, small businesses and agencies, and I test them the way a QA engineer would{" "}
            <span className="font-semibold" style={{ color: "hsl(var(--hero-text-primary))" }}>before they go live</span>.
          </motion.p>

          <motion.ul variants={item} className="flex flex-wrap gap-2" aria-label="Ways to work together">
            {ENGAGEMENTS.map((e) => (
              <li key={e} className="rounded-full border border-foreground/10 bg-background/40 px-3 py-1 text-xs font-medium text-foreground/80 backdrop-blur">
                {e}
              </li>
            ))}
          </motion.ul>

          <motion.div variants={item} className="flex flex-col gap-3 sm:flex-row">
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => scrollToId("packages")}
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3.5 font-semibold text-white shadow-[0_10px_30px_-10px_rgba(14,165,233,0.8)] outline-none transition-shadow hover:shadow-[0_14px_36px_-10px_rgba(14,165,233,0.95)] focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              See fixed-price services
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={onOpenWizard}
              className="glass inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-semibold outline-none focus-visible:ring-2 focus-visible:ring-primary"
              style={{ color: "hsl(var(--hero-text-primary))" }}
            >
              Start a small paid pilot
            </motion.button>
          </motion.div>

          <motion.p variants={item} className="text-sm" style={{ color: "hsl(var(--hero-text-secondary))" }}>
            {profile.availability} ·{" "}
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("projects");
              }}
              className="underline underline-offset-4 hover:text-primary"
            >
              see my work
            </a>
          </motion.p>

          <motion.div
            variants={item}
            className="flex items-start gap-3 rounded-2xl border border-l-4 border-foreground/10 border-l-cyan-500 bg-background/30 p-4 backdrop-blur-sm"
          >
            <Sparkles className="mt-1 h-4 w-4 shrink-0 text-cyan-500" aria-hidden />
            <p className="text-sm italic md:text-base" style={{ color: "hsl(var(--hero-text-secondary))" }}>
              "Single owner from idea to launch: designing, coding and shipping full-stack, AI-powered products and GenAI systems with QA baked in."
            </p>
          </motion.div>

          {/* Tech badges on small screens */}
          <motion.ul variants={item} className="flex flex-wrap gap-2 pt-1 lg:hidden" aria-label="Main technologies">
            {TECH.slice(0, 8).map((t) => (
              <li key={t.label} className="flex items-center gap-1.5 rounded-full border border-foreground/10 bg-background/50 px-3 py-1.5 text-xs font-medium backdrop-blur">
                <t.icon className={`h-3.5 w-3.5 ${t.color}`} aria-hidden />
                {t.label}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Right: technology cluster and agent console */}
        <div className="relative hidden flex-col items-center justify-center gap-8 lg:flex">
          <motion.ul
            className="flex max-w-md flex-wrap justify-center gap-2.5"
            aria-label="Main technologies"
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04, delayChildren: 0.25 } } }}
          >
            {TECH.map((t) => (
              <motion.li
                key={t.label}
                variants={{ hidden: { opacity: 0, y: 10, scale: 0.96 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease } } }}
                whileHover={{ y: -3, scale: 1.04 }}
                className="glass flex cursor-default items-center gap-2 rounded-full px-3.5 py-1.5"
              >
                <t.icon className={`h-4 w-4 ${t.color}`} aria-hidden />
                <span className="text-xs font-semibold" style={{ color: "hsl(var(--hero-text-primary))" }}>
                  {t.label}
                </span>
              </motion.li>
            ))}
          </motion.ul>
          <AgentTerminal />
          <div className="hero-orb hero-orb--glow absolute left-1/2 top-1/2 -z-10 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2" aria-hidden />
        </div>
      </div>
    </section>
  );
}
