// Post-build step (runs after `vite build`, on Netlify too). Node standard library only.
// 1. Writes the FAQ as FAQPage JSON-LD and as no-JS fallback text into dist/index.html,
//    from the same file the React FAQ uses, so the three never drift.
// 2. Writes a static, fully crawlable case-study page for each entry in
//    src/content/case-studies.json at dist/projects/<slug>/index.html.
// 3. Writes dist/404.html (served with HTTP 404 by Netlify, see netlify.toml).
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const SITE = "https://bablookumar.netlify.app";
const WA = "917888632265";
const EMAIL = "bablooshahcse@gmail.com";

const faqs = JSON.parse(readFileSync(join(root, "src/content/faq.json"), "utf8"));
const studies = JSON.parse(readFileSync(join(root, "src/content/case-studies.json"), "utf8"));

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const ld = (obj) => `<script type="application/ld+json">\n${JSON.stringify(obj, null, 2).replace(/</g, "\\u003c")}\n</script>`;
const wa = (text) => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;

// ---------- 1. FAQ into index.html ----------
const indexPath = join(dist, "index.html");
let index = readFileSync(indexPath, "utf8");
if (!index.includes("<!--FAQ_JSONLD-->") || !index.includes("<!--FAQ_NOSCRIPT-->")) {
  throw new Error("FAQ markers missing from dist/index.html");
}
const faqLd = ld({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${SITE}/#faq`,
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});
const faqHtml = [
  '<section id="faq">',
  "          <h2>Frequently asked questions</h2>",
  ...faqs.map((f) => `          <h3>${esc(f.q)}</h3>\n          <p>${esc(f.a)}</p>`),
  "        </section>",
].join("\n");
index = index.replace("<!--FAQ_JSONLD-->", faqLd).replace("<!--FAQ_NOSCRIPT-->", faqHtml);
writeFileSync(indexPath, index);

// ---------- shared page shell ----------
const css = `
:root{--bg:#f6f7fb;--fg:#0b1220;--muted:#5b6475;--card:#ffffff;--line:rgba(11,18,32,.09);--accent:#0ea5e9;--accent2:#2563eb;--chip:rgba(11,18,32,.05)}
.dark{--bg:#070b14;--fg:#f1f5f9;--muted:#94a3b8;--card:rgba(255,255,255,.04);--line:rgba(255,255,255,.09);--accent:#22d3ee;--accent2:#3b82f6;--chip:rgba(255,255,255,.06)}
*{box-sizing:border-box}html{scroll-behavior:smooth}@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{animation:none!important;transition:none!important}}
body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.65 ui-sans-serif,-apple-system,BlinkMacSystemFont,"SF Pro Text","Segoe UI",Inter,Roboto,"Helvetica Neue",Arial,sans-serif;-webkit-font-smoothing:antialiased}
a{color:var(--accent2)}.dark a{color:var(--accent)}a:focus-visible,button:focus-visible{outline:2px solid var(--accent);outline-offset:2px;border-radius:6px}
.bg{position:fixed;inset:0;pointer-events:none;z-index:-1;background:radial-gradient(600px 400px at 10% -5%,rgba(34,211,238,.16),transparent 60%),radial-gradient(700px 500px at 100% 10%,rgba(59,130,246,.14),transparent 60%)}
header{position:sticky;top:12px;z-index:10;margin:12px auto 0;max-width:1040px;padding:0 12px}
.bar{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 14px;border-radius:18px;background:color-mix(in srgb,var(--bg) 60%,transparent);backdrop-filter:blur(18px) saturate(180%);-webkit-backdrop-filter:blur(18px) saturate(180%);border:1px solid var(--line)}
.brand{display:inline-flex;align-items:center;gap:10px;font-weight:600;font-size:18px;color:var(--fg)!important;text-decoration:none}
.brand svg{width:34px;height:34px}
@font-face{font-family:"Unbounded Brand";src:url(/fonts/unbounded-800-brand.woff2) format("woff2");font-weight:800;font-display:swap}
.wordmark{font-family:"Unbounded Brand",system-ui,sans-serif;font-weight:800;font-size:21px;letter-spacing:.06em;text-transform:uppercase;line-height:1}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:10px 16px;border-radius:12px;font-weight:600;font-size:14px;text-decoration:none}
.btn-primary{color:#fff!important;background:linear-gradient(90deg,#06b6d4,#2563eb);box-shadow:0 8px 24px -10px rgba(14,165,233,.8)}
.btn-wa{color:#fff!important;background:#047857}.btn-ghost{color:var(--fg)!important;border:1px solid var(--line);background:var(--card)}
main{max-width:860px;margin:0 auto;padding:28px 20px 40px}
nav.crumbs{font-size:14px;color:var(--muted);margin:18px 0 8px}nav.crumbs ol{list-style:none;display:flex;flex-wrap:wrap;gap:6px;padding:0;margin:0}nav.crumbs li+li:before{content:"/";margin-right:6px;opacity:.5}
.label{display:inline-block;padding:4px 12px;border-radius:999px;font-size:13px;font-weight:600;color:#92400e;background:rgba(245,158,11,.12);border:1px solid rgba(245,158,11,.35)}.dark .label{color:#fbbf24}
h1{font-size:clamp(2rem,4.6vw,3.1rem);line-height:1.08;letter-spacing:-.03em;margin:14px 0 12px;text-wrap:balance}
h2{font-size:1.45rem;letter-spacing:-.02em;margin:40px 0 12px}
.lead{font-size:1.15rem;color:var(--muted);margin:0 0 14px}
.note{font-size:14px;color:var(--muted);border-left:3px solid var(--accent);padding:6px 12px;background:var(--chip);border-radius:0 10px 10px 0}
.card{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:20px 22px;margin-top:12px}
ul.list{padding-left:20px;margin:8px 0}ul.list li{margin:6px 0}
.flow{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:0;list-style:none;margin:0}
.flow li{padding:8px 12px;border-radius:12px;background:var(--chip);border:1px solid var(--line);font-size:14px}
.flow li+li:before{content:"→";margin-right:8px;color:var(--muted)}
.chips{display:flex;flex-wrap:wrap;gap:8px;padding:0;list-style:none;margin:8px 0}.chips li{padding:5px 12px;border-radius:999px;background:var(--chip);border:1px solid var(--line);font-size:13px}
.grid{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));padding:0;list-style:none;margin:0}.grid li{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:14px 16px;font-weight:600}
.cta{margin-top:44px;padding:26px;border-radius:22px;border:1px solid var(--line);background:linear-gradient(135deg,rgba(34,211,238,.12),rgba(59,130,246,.12))}
.cta p{margin:0 0 14px;color:var(--muted)}.row{display:flex;flex-wrap:wrap;gap:10px}
.more{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));padding:0;list-style:none}
.more a{display:block;padding:14px 16px;border-radius:14px;border:1px solid var(--line);background:var(--card);text-decoration:none;color:var(--fg)!important;font-weight:600}
footer{max-width:860px;margin:0 auto;padding:24px 20px 60px;color:var(--muted);font-size:14px;border-top:1px solid var(--line)}
.theme{border:1px solid var(--line);background:var(--card);color:var(--fg);border-radius:999px;width:38px;height:38px;cursor:pointer;font-size:16px}
@media (max-width:520px){.hide-sm{display:none}}
.bar>.row{flex-wrap:nowrap}
@media (max-width:374px){.bar{gap:8px;padding:10px}.brand{gap:6px}.brand svg{width:28px;height:28px}.wordmark{font-size:15px;letter-spacing:.03em}.bar .btn{padding:9px 12px}.bar>.row{gap:6px}}
`;

const MARK = `<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="g" x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#22d3ee"/><stop offset=".55" stop-color="#3b82f6"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient></defs><path d="M18 32L46 22M18 32L49 42" stroke="url(#g)" stroke-width="1.6" stroke-linecap="round" opacity=".55" fill="none"/><path d="M18 12H36a10 10 0 0 1 0 20H18M18 32H39a10 10 0 0 1 0 20H18M18 12V52" stroke="url(#g)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/><g fill="url(#g)"><circle cx="18" cy="12" r="3.6"/><circle cx="18" cy="32" r="3.6"/><circle cx="18" cy="52" r="3.6"/><circle cx="46" cy="22" r="3.6"/><circle cx="49" cy="42" r="3.6"/></g></svg>`;

const themeBoot = `<script>try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}</script>`;
const themeToggle = `<script>document.getElementById("theme").addEventListener("click",function(){var d=document.documentElement.classList.toggle("dark");try{localStorage.setItem("theme",d?"dark":"light")}catch(e){}this.setAttribute("aria-label",d?"Switch to light theme":"Switch to dark theme")});</script>`;

function shell({ title, description, canonical, ogImage, robots = "index, follow, max-image-preview:large", jsonld = [], body }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}" />
<meta name="robots" content="${robots}" />
<meta name="author" content="Babloo Kumar Sah" />
<meta name="theme-color" content="#0b1220" />
<meta name="color-scheme" content="light dark" />
${canonical ? `<link rel="canonical" href="${canonical}" />` : ""}
<link rel="icon" href="/favicon.ico" sizes="48x48" />
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
<link rel="manifest" href="/site.webmanifest" />
<meta property="og:type" content="article" />
<meta property="og:site_name" content="Babloo Kumar Sah | AI &amp; Full-Stack Engineer" />
<meta property="og:title" content="${esc(title)}" />
<meta property="og:description" content="${esc(description)}" />
${canonical ? `<meta property="og:url" content="${canonical}" />` : ""}
<meta property="og:image" content="${ogImage}" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${esc(title)}" />
<meta name="twitter:description" content="${esc(description)}" />
<meta name="twitter:image" content="${ogImage}" />
${themeBoot}
<style>${css}</style>
${jsonld.map(ld).join("\n")}
</head>
<body>
<div class="bg" aria-hidden="true"></div>
<a href="#main" class="btn btn-ghost" style="position:absolute;left:-9999px" onfocus="this.style.left='12px';this.style.top='12px'" onblur="this.style.left='-9999px'">Skip to content</a>
<header><div class="bar">
<a class="brand" href="/" aria-label="Babloo, home">${MARK}<span class="wordmark">Babloo</span></a>
<div class="row" style="align-items:center">
<a class="btn btn-ghost hide-sm" href="/#projects">All projects</a>
<a class="btn btn-primary" href="/#contact">Hire me</a>
<button id="theme" class="theme" type="button" aria-label="Switch theme">◐</button>
</div></div></header>
${body}
<footer><p>© 2026 Babloo Kumar Sah · AI &amp; Full-Stack Engineer · <a href="mailto:${EMAIL}">${EMAIL}</a> · <a href="https://www.linkedin.com/in/bablooai/" rel="noopener">LinkedIn</a> · <a href="https://github.com/babloodev" rel="noopener">GitHub</a></p></footer>
${themeToggle}
</body>
</html>
`;
}

// ---------- 2. case-study pages ----------
for (const c of studies) {
  const url = `${SITE}/projects/${c.slug}/`;
  const ogFile = `/og/${c.slug}.png`;
  const ogImage = existsSync(join(root, "public", ogFile)) ? `${SITE}${ogFile}` : `${SITE}/og-image.png`;
  const others = studies.filter((o) => o.slug !== c.slug);
  const section = (title, html) => (html ? `<h2>${title}</h2>\n${html}` : "");
  const list = (items) => (items && items.length ? `<ul class="list">${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>` : "");
  const github = c.links && c.links.github;

  const work = {
    "@context": "https://schema.org",
    "@type": c.kind || "CreativeWork",
    "@id": `${url}#work`,
    name: c.title,
    headline: c.title,
    description: c.metaDescription,
    url,
    image: ogImage,
    inLanguage: "en",
    author: { "@type": "Person", "@id": `${SITE}/#person`, name: "Babloo Kumar Sah", url: `${SITE}/` },
    keywords: c.stack.join(", "),
    ...(c.kind === "SoftwareSourceCode" ? { programmingLanguage: c.stack.filter((s) => /Python|TypeScript|JavaScript/.test(s)) } : {}),
    ...(github ? { codeRepository: github, license: "https://opensource.org/licenses/MIT" } : {}),
    isPartOf: { "@id": `${SITE}/#website` },
  };
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE}/#projects` },
      { "@type": "ListItem", position: 3, name: c.title, item: url },
    ],
  };

  const body = `<main id="main">
<nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li><a href="/#projects">Projects</a></li><li aria-current="page">${esc(c.title)}</li></ol></nav>
<article>
<span class="label">${esc(c.label)}</span>
<h1>${esc(c.title)}</h1>
<p class="lead">${esc(c.summary)}</p>
<p class="note">${esc(c.disclaimer)}</p>
${github ? `<p class="row" style="margin-top:16px"><a class="btn btn-ghost" href="${github}" rel="noopener">View the source on GitHub</a></p>` : ""}
${section("The problem", `<p>${esc(c.problem)}</p>`)}
${section("The solution", list(c.solution))}
${section("Architecture", `<ol class="flow">${c.architecture.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>`)}
${section("Technology stack", `<ul class="chips">${c.stack.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>`)}
${section("Testing", list(c.testing))}
${section("Running and deployment", `<p>${esc(c.deployment)}</p>`)}
${section("Verified results", `<ul class="grid">${c.outcomes.map((o) => `<li>${esc(o)}</li>`).join("")}</ul>`)}
${section("Limits, stated plainly", list(c.limits))}
</article>
<div class="cta">
<h2 style="margin-top:0">Need something like this?</h2>
<p>I build and fix AI agents, automations, API integrations and full-stack apps, and test them before they go live. Fixed-price projects, remote contracts and retainers.</p>
<div class="row">
<a class="btn btn-wa" href="${wa(`Hi Babloo, I read your ${c.title} case study and want to discuss a similar project.\nProject details: `)}" rel="noopener">Chat on WhatsApp</a>
<a class="btn btn-primary" href="/#packages">See fixed-price services</a>
<a class="btn btn-ghost" href="mailto:${EMAIL}?subject=${encodeURIComponent(`Project like ${c.title}`)}">Email me</a>
</div>
</div>
<h2>More case studies</h2>
<ul class="more">${others.map((o) => `<li><a href="/projects/${o.slug}/">${esc(o.title)} →</a></li>`).join("")}</ul>
</main>`;

  const html = shell({ title: c.metaTitle, description: c.metaDescription, canonical: url, ogImage, jsonld: [work, crumbs], body });
  const out = join(dist, "projects", c.slug, "index.html");
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
}

// ---------- 3. 404 ----------
const notFound = shell({
  title: "Page not found | Babloo Kumar Sah",
  description: "This page does not exist. Go to Babloo Kumar Sah's portfolio: AI & Full-Stack Engineer.",
  canonical: "",
  ogImage: `${SITE}/og-image.png`,
  robots: "noindex, follow",
  body: `<main id="main" style="text-align:center;padding-top:60px">
<p class="label">404</p>
<h1>This page doesn't exist</h1>
<p class="lead">The link may be old or mistyped. Here are the main places to go.</p>
<div class="row" style="justify-content:center;margin:24px 0"><a class="btn btn-primary" href="/">Go to the home page</a><a class="btn btn-ghost" href="/#contact">Contact Babloo</a></div>
<h2>Case studies</h2>
<ul class="more" style="text-align:left">${studies.map((o) => `<li><a href="/projects/${o.slug}/">${esc(o.title)} →</a></li>`).join("")}</ul>
</main>`,
});
writeFileSync(join(dist, "404.html"), notFound);

console.log(`static pages: index FAQ (${faqs.length}), ${studies.length} case studies, 404`);
