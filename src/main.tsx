import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { ErrorBoundary } from "./components/ErrorBoundary";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>
);

// Phones skip off-screen sections (content-visibility). Render them once at idle, and again after a
// width change, so the browser remembers their real heights and section jumps land exactly.
function measureSections() {
  const root = document.documentElement;
  root.classList.add("cv-measure");
  // Keep it for one full frame: the browser records the remembered sizes during that frame's rendering.
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("cv-measure")));
}
function whenIdle(cb: () => void) {
  const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
  if (w.requestIdleCallback) w.requestIdleCallback(cb, { timeout: 2000 });
  else window.setTimeout(cb, 800);
}
window.addEventListener("load", () => {
  document.fonts.ready.then(() => whenIdle(measureSections));
});
let lastWidth = window.innerWidth;
let resizeTimer = 0;
window.addEventListener("resize", () => {
  if (window.innerWidth === lastWidth) return;
  lastWidth = window.innerWidth;
  window.clearTimeout(resizeTimer);
  resizeTimer = window.setTimeout(() => whenIdle(measureSections), 300);
});
