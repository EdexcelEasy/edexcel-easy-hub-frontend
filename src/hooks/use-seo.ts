import { useEffect } from "react";

export const SITE_URL = "https://edexceleasy.org";
export const SITE_NAME = "Edexcel Easy";

export interface SeoOptions {
  title: string;
  description: string;
  /** Path on this site, e.g. /igcse/physics */
  path: string;
  keywords?: string[];
  image?: string;
  /** Structured data (JSON-LD) objects for this page */
  jsonLd?: Record<string, unknown>[];
}

const setMeta = (attr: "name" | "property", key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  const created = !el;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  const previous = el.getAttribute("content");
  el.setAttribute("content", content);
  return () => {
    if (created) el?.remove();
    else if (previous !== null) el?.setAttribute("content", previous);
  };
};

const setCanonical = (href: string) => {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  const created = !el;
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  const previous = el.getAttribute("href");
  el.setAttribute("href", href);
  return () => {
    if (created) el?.remove();
    else if (previous !== null) el?.setAttribute("href", previous);
  };
};

/**
 * Sets the page title, meta description, canonical URL, Open Graph and Twitter tags
 * and JSON-LD structured data for one page, and puts the site defaults back when the page is left.
 */
export const useSeo = (options: SeoOptions | null) => {
  const serialized = options ? JSON.stringify(options) : "";

  useEffect(() => {
    if (!options) return;
    const url = `${SITE_URL}${options.path}`;
    const image = options.image || `${SITE_URL}/logo.png`;
    const previousTitle = document.title;
    document.title = options.title;

    const cleanups = [
      setCanonical(url),
      setMeta("name", "description", options.description),
      setMeta("property", "og:title", options.title),
      setMeta("property", "og:description", options.description),
      setMeta("property", "og:type", "website"),
      setMeta("property", "og:url", url),
      setMeta("property", "og:site_name", SITE_NAME),
      setMeta("property", "og:image", image),
      setMeta("name", "twitter:card", "summary_large_image"),
      setMeta("name", "twitter:title", options.title),
      setMeta("name", "twitter:description", options.description),
      setMeta("name", "twitter:image", image),
    ];
    if (options.keywords?.length) {
      cleanups.push(setMeta("name", "keywords", options.keywords.join(", ")));
    }

    const scripts = (options.jsonLd || []).map((data) => {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.dataset.seo = "page";
      script.text = JSON.stringify(data);
      document.head.appendChild(script);
      return script;
    });

    return () => {
      document.title = previousTitle;
      cleanups.forEach((undo) => undo());
      scripts.forEach((s) => s.remove());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [serialized]);
};
