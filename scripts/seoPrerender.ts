// Build step: gives each main page its own HTML file with the right title, description, canonical link,
// social tags and structured data, and writes sitemap.xml. The site is a single-page app, so without this
// every URL starts with the home page's details until JavaScript runs.
//
// Pages are written as <path>.html (e.g. dist/igcse/physics.html): Netlify serves that file at /igcse/physics
// with no trailing-slash redirect. A page that has child pages (e.g. /igcse-past-papers) is skipped, so no
// URL is both a file and a folder; it still gets its details in the browser.

import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";
import { DEFAULT_IMAGE, SITE_NAME, SITE_URL, type SeoOptions } from "../src/lib/seo-config";
import { getPrerenderPaths, getRouteSeo, getSitemapEntries } from "../src/data/routeSeo";

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const escapeJson = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");

// Tags this step writes itself; any copy already in index.html is removed first
const MANAGED_TAGS = [
  /<title>[\s\S]*?<\/title>\s*/gi,
  /<meta\s+name="(description|keywords|robots)"[^>]*>\s*/gi,
  /<meta\s+name="twitter:(title|description|image|card)"[^>]*>\s*/gi,
  /<meta\s+property="og:(title|description|type|url|image|site_name)"[^>]*>\s*/gi,
  /<link\s+rel="canonical"[^>]*>\s*/gi,
];

export const headFor = (seo: SeoOptions) => {
  const url = `${SITE_URL}${seo.path}`;
  const image = seo.image || DEFAULT_IMAGE;
  const tags = [
    `<title>${escapeHtml(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtml(seo.description)}" />`,
    seo.keywords?.length ? `<meta name="keywords" content="${escapeHtml(seo.keywords.join(", "))}" />` : "",
    `<meta name="robots" content="${seo.noindex ? "noindex, follow" : "index, follow, max-image-preview:large"}" />`,
    `<link rel="canonical" href="${escapeHtml(url)}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:type" content="${seo.type || "website"}" />`,
    `<meta property="og:url" content="${escapeHtml(url)}" />`,
    `<meta property="og:title" content="${escapeHtml(seo.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(seo.description)}" />`,
    `<meta property="og:image" content="${escapeHtml(image)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(seo.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(image)}" />`,
    ...(seo.jsonLd || []).map((d) => `<script type="application/ld+json" data-seo="page">${escapeJson(d)}</script>`),
  ];
  return tags.filter(Boolean).map((t) => `    ${t}`).join("\n");
};

/** A plain heading, summary and links for crawlers that don't run JavaScript. Browsers with JavaScript never show it. */
const noscriptFor = (seo: SeoOptions) => {
  const heading = seo.title.replace(` | ${SITE_NAME}`, "");
  const links: [string, string][] = [
    ["/", "Home"],
    ["/igcse-past-papers", "IGCSE past papers"],
    ["/ial-past-papers", "IAL past papers"],
    ["/igcse-subjects", "IGCSE subjects"],
    ["/ial-subjects", "IAL subjects"],
    ["/blog", "Blog"],
  ];
  return `<noscript><h1>${escapeHtml(heading)}</h1><p>${escapeHtml(seo.description)}</p><nav>${links
    .map(([href, text]) => `<a href="${href}">${text}</a>`)
    .join(" | ")}</nav></noscript>`;
};

export const renderPage = (template: string, seo: SeoOptions) => {
  let html = template;
  for (const re of MANAGED_TAGS) html = html.replace(re, "");
  html = html.replace("</head>", `${headFor(seo)}\n  </head>`);
  html = html.replace('<div id="root"></div>', `<div id="root"></div>\n    ${noscriptFor(seo)}`);
  return html;
};

export const renderShell = (template: string) => {
  const home = getRouteSeo("/");
  let html = template;
  for (const re of MANAGED_TAGS) html = html.replace(re, "");
  const tags = [
    `<title>${escapeHtml(SITE_NAME)}</title>`,
    `<meta name="description" content="${escapeHtml(home.description)}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:image" content="${escapeHtml(DEFAULT_IMAGE)}" />`,
  ];
  return html.replace("</head>", `${tags.map((t) => `    ${t}`).join("\n")}\n  </head>`);
};

export const sitemapXml = () => {
  const urls = getSitemapEntries().map(({ path: p, lastmod }) => {
    const loc = escapeHtml(`${SITE_URL}${p === "/" ? "/" : p}`);
    return `  <url><loc>${loc}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}</url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
};

export const seoPrerender = (): Plugin => {
  let outDir = "dist";
  return {
    name: "edexcel-easy-seo-prerender",
    apply: "build",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const indexFile = path.join(outDir, "index.html");
      if (!fs.existsSync(indexFile)) return;
      const template = fs.readFileSync(indexFile, "utf8");
      const paths = getPrerenderPaths();
      const isParent = (p: string) => p !== "/" && paths.some((other) => other.startsWith(`${p}/`));

      let written = 0;
      for (const p of paths) {
        const seo = getRouteSeo(p);
        if (seo.noindex) throw new Error(`SEO: ${p} is listed for prerendering but has no page details`);
        if (isParent(p)) continue;
        const file = p === "/" ? indexFile : path.join(outDir, `${p.slice(1)}.html`);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, renderPage(template, seo));
        written++;
      }
      // Shell for every other URL (see public/_redirects): no canonical link, so a past paper page or a mistyped
      // URL never tells search engines it is the home page; the page sets its own details once it loads.
      fs.writeFileSync(path.join(outDir, "app.html"), renderShell(template));
      fs.writeFileSync(path.join(outDir, "sitemap.xml"), sitemapXml());
      console.log(`SEO: wrote ${written} page heads and a sitemap with ${getSitemapEntries().length} URLs`);
    },
  };
};
