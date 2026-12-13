import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { ease } from "@/lib/motion";

type Tone = "cmd" | "info" | "ok" | "warn" | "fail";
type Line = { tone: Tone; text: string };

// Illustrative runs that mirror the kind of work on this site. They are a visual, not logs from a client system.
const RUNS: { title: string; lines: Line[] }[] = [
  {
    title: "lead-intake · demo",
    lines: [
      { tone: "cmd", text: "agent run lead-intake --demo" },
      { tone: "info", text: "webhook received · signature ok" },
      { tone: "info", text: "llm score 82/100 → hot · schema valid" },
      { tone: "warn", text: "duplicate retry ignored (409)" },
      { tone: "ok", text: "lead saved · sales alert queued" },
      { tone: "ok", text: "pytest: 115 passed" },
    ],
  },
  {
    title: "workflow-fix · demo",
    lines: [
      { tone: "cmd", text: "n8n doctor --workflow invoices" },
      { tone: "fail", text: "step 4 drops rows when a field is empty" },
      { tone: "info", text: "patch: validate input, retry once, then alert" },
      { tone: "ok", text: "duplicate guard added on write" },
      { tone: "ok", text: "test run on sample data: 0 errors" },
    ],
  },
  {
    title: "launch-check · demo",
    lines: [
      { tone: "cmd", text: "npx playwright test checkout" },
      { tone: "ok", text: "sign-up and sign-in" },
      { tone: "ok", text: "role access: admin / member" },
      { tone: "fail", text: "coupon edge case → reported as P2" },
      { tone: "info", text: "findings report ready" },
    ],
  },
];

const TONE: Record<Tone, { mark: string; cls: string }> = {
  cmd: { mark: "$", cls: "text-foreground/90" },
  info: { mark: "→", cls: "text-sky-500 dark:text-sky-400" },
  ok: { mark: "✓", cls: "text-emerald-600 dark:text-emerald-400" },
  warn: { mark: "!", cls: "text-amber-600 dark:text-amber-400" },
  fail: { mark: "✗", cls: "text-rose-600 dark:text-rose-400" },
};

export function AgentTerminal() {
  const [run, setRun] = useState(0);
  const [shown, setShown] = useState(0);
  const [typed, setTyped] = useState(0);
  const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Phones type in bigger chunks, so the console re-renders about half as often.
  const chunk = typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches ? 4 : 2;
  const lines = RUNS[run].lines;

  useEffect(() => {
    if (reduce) {
      setShown(lines.length);
      setTyped(Infinity);
      return;
    }
    let timer: number;
    if (shown < lines.length) {
      const current = lines[shown];
      if (typed < current.text.length) {
        timer = window.setTimeout(() => setTyped((n) => n + chunk), (current.tone === "cmd" ? 34 : 14) * (chunk / 2));
      } else {
        timer = window.setTimeout(() => {
          setShown((s) => s + 1);
          setTyped(0);
        }, current.tone === "cmd" ? 420 : 260);
      }
    } else {
      timer = window.setTimeout(() => {
        setRun((r) => (r + 1) % RUNS.length);
        setShown(0);
        setTyped(0);
      }, 3200);
    }
    return () => window.clearTimeout(timer);
  }, [shown, typed, lines, reduce, chunk]);

  return (
    <motion.figure
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.35, ease }}
      className="glass w-full max-w-[440px] overflow-hidden rounded-2xl"
      aria-label="Example agent console (illustration)"
    >
      <div className="flex items-center gap-2 border-b border-foreground/10 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" aria-hidden />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" aria-hidden />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" aria-hidden />
        <span className="ml-auto flex items-center gap-1.5 font-mono text-[11px] tracking-wide text-muted-foreground">
          <Sparkles className="h-3 w-3" aria-hidden />
          {RUNS[run].title}
        </span>
      </div>
      <div className="relative h-[228px] px-5 py-4 font-mono text-[12.5px] leading-6" aria-hidden>
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.05]"
          style={{ backgroundImage: "radial-gradient(currentColor 1px, transparent 1px)", backgroundSize: "12px 12px" }}
        />
        {lines.slice(0, Math.min(shown + 1, lines.length)).map((l, i) => {
          const full = i < shown;
          const text = full ? l.text : l.text.slice(0, typed);
          return (
            <div key={`${run}-${i}`} className="relative flex gap-2.5">
              <span className={TONE[l.tone].cls}>{TONE[l.tone].mark}</span>
              <span className={l.tone === "cmd" ? "text-foreground" : "text-muted-foreground"}>
                {text}
                {!full && <span className="caret ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 bg-cyan-500" />}
              </span>
            </div>
          );
        })}
        {shown >= lines.length && (
          <div className="relative mt-1 flex gap-2.5 font-semibold">
            <span className="text-cyan-500">➜</span>
            <span className="text-foreground">done · waiting for the next task</span>
            <span className="caret mt-1.5 inline-block h-3.5 w-1.5 bg-cyan-500" />
          </div>
        )}
      </div>
      <figcaption className="sr-only">An illustrative console showing the kind of automation, fixing and testing work described on this page.</figcaption>
    </motion.figure>
  );
}
