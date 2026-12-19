// Plain SEO settings and types with no React imports, so the build step (vite.config.ts) can use them too.

export const SITE_URL = "https://edexceleasy.org";
export const SITE_NAME = "Edexcel Easy";
export const DEFAULT_IMAGE = `${SITE_URL}/logo.png`;

export interface SeoOptions {
  title: string;
  description: string;
  /** Path on this site, e.g. /igcse/physics */
  path: string;
  keywords?: string[];
  image?: string;
  /** "website" for most pages, "article" for blog posts */
  type?: "website" | "article";
  /** Ask search engines not to index this page (e.g. a page that doesn't exist) */
  noindex?: boolean;
  /** Structured data (JSON-LD) objects for this page */
  jsonLd?: Record<string, unknown>[];
}

export interface Crumb {
  name: string;
  path: string;
}

export const breadcrumbJsonLd = (crumbs: Crumb[]): Record<string, unknown> => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: c.name,
    item: `${SITE_URL}${c.path}`,
  })),
});
