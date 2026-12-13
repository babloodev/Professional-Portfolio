import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Returns the id of the section that crosses a line ~35% down the viewport.
 * After a nav click, the clicked id is held until the smooth scroll settles,
 * so the indicator does not flicker through the sections in between.
 */
export function useScrollSpy(ids: string[], lineRatio = 0.35) {
  const [active, setActive] = useState<string | null>(null);
  const lockUntil = useRef(0);
  const heldId = useRef<string | null>(null);
  const frame = useRef(0);

  const compute = useCallback(() => {
    frame.current = 0;
    if (Date.now() < lockUntil.current) return;
    const line = window.innerHeight * lineRatio;
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    let current: string | null = null;
    for (const id of ids) {
      const el = document.getElementById(id);
      if (!el) continue;
      if (el.getBoundingClientRect().top <= line) current = id;
    }
    if (atBottom && ids.length) {
      // A clicked section near the end of the page cannot scroll to the top, so keep it
      // active while it is on screen instead of jumping to the last section.
      const held = heldId.current ? document.getElementById(heldId.current) : null;
      const top = held?.getBoundingClientRect().top;
      current = held && top !== undefined && top >= 0 && top < window.innerHeight * 0.6 ? heldId.current : ids[ids.length - 1];
    } else {
      heldId.current = null;
    }
    setActive(current);
  }, [ids, lineRatio]);

  useEffect(() => {
    const onScroll = () => {
      if (!frame.current) frame.current = requestAnimationFrame(compute);
    };
    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const onEnd = () => {
      lockUntil.current = 0;
      compute();
    };
    window.addEventListener("scrollend", onEnd);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("scrollend", onEnd);
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, [compute]);

  /** Mark an id active right away (used on click) and hold it while scrolling there. */
  const hold = useCallback((id: string | null, ms = 1200) => {
    lockUntil.current = Date.now() + ms;
    heldId.current = id;
    setActive(id);
  }, []);

  return { active, hold };
}

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Scroll to a section; sections carry scroll-margin-top so the fixed header never covers headings. */
export function scrollToId(id: string) {
  const behavior: ScrollBehavior = prefersReducedMotion() ? "auto" : "smooth";
  if (id === "top") {
    window.scrollTo({ top: 0, behavior });
  } else {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior, block: "start" });
    // Off-screen sections use estimated heights on phones (content-visibility), so the first scroll
    // can land a little off once they render. Correct it after the scroll settles.
    if (el) {
      let tries = 0;
      const settle = () => {
        const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
        const off = el.getBoundingClientRect().top - margin;
        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
        if (Math.abs(off) > 6 && !atBottom && tries++ < 3) {
          window.scrollBy({ top: off, behavior: "auto" });
          window.setTimeout(settle, 120);
        }
      };
      if ("onscrollend" in window && behavior === "smooth") window.addEventListener("scrollend", settle, { once: true });
      else window.setTimeout(settle, behavior === "smooth" ? 900 : 60);
    }
  }
  history.replaceState(null, "", id === "top" ? window.location.pathname : `#${id}`);
}
