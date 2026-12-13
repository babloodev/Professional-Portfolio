import { useEffect, useRef } from "react";

/**
 * Canvas background for the hero: drifting nodes linked when close, a soft light that
 * follows the pointer, and brighter "signals" along a few links. It is decoration only
 * (aria-hidden) and is cheap by design:
 * - fewer nodes on small screens and on low-core devices, DPR capped at 1.5
 * - pauses when off screen or when the tab is hidden
 * - draws one still frame under prefers-reduced-motion
 * - starts after the browser is idle so it never competes with the first paint
 */
export function NeuralField({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const cores = navigator.hardwareConcurrency || 4;
    let w = 0, h = 0, dpr = 1;
    let running = false, visible = true, raf = 0;
    // Touch devices: draw at ~30 fps and pause while the page is scrolling, so the canvas
    // never competes with the scroll for the main thread.
    let scrolling = false, scrollTimer = 0, lastFrame = 0;
    const frameGap = coarse ? 33 : 0;
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999 };

    type Node = { x: number; y: number; vx: number; vy: number; r: number };
    let nodes: Node[] = [];

    const isDark = () => document.documentElement.classList.contains("dark");

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = rect.width; h = rect.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const area = w * h;
      const base = w < 768 ? 26 : cores <= 4 ? 44 : 64;
      const count = Math.max(18, Math.min(base, Math.round(area / 22000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: Math.random() * 1.3 + 0.9,
      }));
    };

    const linkDist = () => (w < 768 ? 110 : 150);
    let t = 0;

    const draw = () => {
      t += 1;
      const dark = isDark();
      ctx.clearRect(0, 0, w, h);
      pointer.x += (pointer.tx - pointer.x) * 0.08;
      pointer.y += (pointer.ty - pointer.y) * 0.08;

      if (pointer.x > -999) {
        const g = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 260);
        g.addColorStop(0, dark ? "rgba(34,211,238,0.10)" : "rgba(14,165,233,0.09)");
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }

      const D = linkDist();
      const line = dark ? "56,189,248" : "37,99,235";
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 > D * D) continue;
          const d = Math.sqrt(d2);
          let alpha = (1 - d / D) * (dark ? 0.22 : 0.16);
          const mx = (a.x + b.x) / 2 - pointer.x, my = (a.y + b.y) / 2 - pointer.y;
          const near = mx * mx + my * my < 180 * 180;
          if (near) alpha *= 2.2;
          ctx.strokeStyle = `rgba(${line},${alpha.toFixed(3)})`;
          ctx.lineWidth = near ? 1 : 0.7;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          // a few links carry a travelling "signal"
          if ((i + j) % 11 === 0) {
            const p = ((t * 0.006 + (i * 0.37) % 1) % 1);
            ctx.fillStyle = dark ? "rgba(165,243,252,0.75)" : "rgba(59,130,246,0.6)";
            ctx.beginPath(); ctx.arc(a.x + (b.x - a.x) * p, a.y + (b.y - a.y) * p, 1.2, 0, Math.PI * 2); ctx.fill();
          }
        }
      }
      for (const n of nodes) {
        ctx.fillStyle = dark ? "rgba(186,230,253,0.75)" : "rgba(30,64,175,0.45)";
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2); ctx.fill();
      }
    };

    const step = (now: number) => {
      if (running) raf = requestAnimationFrame(step);
      if (scrolling || now - lastFrame < frameGap) return;
      lastFrame = now;
      for (const n of nodes) {
        n.x += n.vx; n.y += n.vy;
        if (n.x < -10) n.x = w + 10; else if (n.x > w + 10) n.x = -10;
        if (n.y < -10) n.y = h + 10; else if (n.y > h + 10) n.y = -10;
      }
      draw();
    };

    const start = () => {
      if (running || reduce || !visible || document.hidden) return;
      running = true; raf = requestAnimationFrame(step);
    };
    const stop = () => { running = false; cancelAnimationFrame(raf); };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = e.clientX - rect.left; pointer.ty = e.clientY - rect.top;
      if (pointer.x < -999) { pointer.x = pointer.tx; pointer.y = pointer.ty; }
    };
    const onLeave = () => { pointer.tx = -9999; pointer.ty = -9999; pointer.x = -9999; pointer.y = -9999; };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start(); else stop();
    });
    const onVis = () => (document.hidden ? stop() : start());
    const onScroll = () => {
      scrolling = true;
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => { scrolling = false; }, 180);
    };
    // Mobile browsers resize the viewport height as the address bar hides; only rebuild on width changes.
    let lastW = -1;
    const ro = new ResizeObserver(() => {
      const width = Math.round(canvas.getBoundingClientRect().width);
      if (width === lastW) return;
      lastW = width; resize(); if (!running) draw();
    });

    const idle = (cb: () => void) => {
      const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
      if (w.requestIdleCallback) w.requestIdleCallback(cb, { timeout: 1500 });
      else window.setTimeout(cb, 600);
    };

    idle(() => {
      resize();
      draw();
      io.observe(canvas);
      ro.observe(canvas);
      document.addEventListener("visibilitychange", onVis);
      if (coarse) window.addEventListener("scroll", onScroll, { passive: true });
      if (!coarse && !reduce) {
        canvas.parentElement?.addEventListener("pointermove", onMove, { passive: true });
        canvas.parentElement?.addEventListener("pointerleave", onLeave);
      }
      start();
    });

    return () => {
      stop(); io.disconnect(); ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(scrollTimer);
      canvas.parentElement?.removeEventListener("pointermove", onMove);
      canvas.parentElement?.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden />;
}
