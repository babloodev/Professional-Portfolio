import { useId } from "react";
import { cn } from "@/lib/utils";

/**
 * Babloo's mark: a "B" drawn as a small neural graph. The stem and two bowls are the
 * letter; the five nodes and the two inner synapses make it read as a network.
 * Animation (node pulses + a signal travelling the outline) is CSS-only and switches
 * off under prefers-reduced-motion (see .brand-mark rules in index.css).
 */
const BRAND_PATH = "M18 12H36a10 10 0 0 1 0 20H18M18 32H39a10 10 0 0 1 0 20H18M18 12V52";
const BRAND_NODES: Array<[number, number]> = [
  [18, 12],
  [18, 32],
  [18, 52],
  [46, 22],
  [49, 42],
];

interface BrandMarkProps {
  className?: string;
  animated?: boolean;
  title?: string;
}

export function BrandMark({ className, animated = true, title }: BrandMarkProps) {
  const id = useId().replace(/:/g, "");
  const grad = `bm-grad-${id}`;
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("brand-mark", animated && "brand-mark--animated", className)}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
    >
      <defs>
        <linearGradient id={grad} x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#22d3ee" />
          <stop offset="0.55" stopColor="#3b82f6" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      {/* inner synapses */}
      <path d="M18 32L46 22M18 32L49 42" stroke={`url(#${grad})`} strokeWidth="1.6" strokeLinecap="round" opacity="0.55" fill="none" />
      {/* the letter */}
      <path d={BRAND_PATH} stroke={`url(#${grad})`} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* signal travelling the outline */}
      {animated && (
        <path className="brand-mark__signal" d={BRAND_PATH} stroke="#e0f2fe" strokeWidth="2.2" strokeLinecap="round" fill="none" pathLength={100} />
      )}
      {BRAND_NODES.map(([cx, cy], i) => (
        <g key={i} className="brand-mark__node" style={{ animationDelay: `${i * 0.45}s` }}>
          <circle cx={cx} cy={cy} r="6.5" fill={`url(#${grad})`} opacity="0.18" className="brand-mark__halo" style={{ transformOrigin: `${cx}px ${cy}px`, animationDelay: `${i * 0.45}s` }} />
          <circle cx={cx} cy={cy} r="3.6" fill={`url(#${grad})`} />
          <circle cx={cx} cy={cy} r="1.4" fill="#f0f9ff" />
        </g>
      ))}
    </svg>
  );
}

/** Mark + wordmark, used in the header, footer and mobile menu. */
export function BrandLockup({ className, animated = true }: { className?: string; animated?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <BrandMark animated={animated} className="h-9 w-9 shrink-0" />
      <span className="brand-wordmark text-[1.2rem] leading-none sm:text-[1.35rem]">Babloo</span>
    </span>
  );
}
