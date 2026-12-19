import { useEffect } from "react";
import { DEFAULT_IMAGE, SITE_NAME, SITE_URL, type SeoOptions } from "@/lib/seo-config";

export { SITE_NAME, SITE_URL };
export type { SeoOptions };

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
    const image = options.image || DEFAULT_IMAGE;
    const previousTitle = document.title;
    document.title = options.title;

    const cleanups = [
      setCanonical(url),
      setMeta("name", "description", options.description),
      setMeta("property", "og:title", options.title),
      setMeta("property", "og:description", options.description),
      setMeta("property", "og:type", options.type || "website"),
      setMeta("property", "og:url", url),
      setMeta("property", "og:site_name", SITE_NAME),
      setMeta("property", "og:image", image),
      setMeta("name", "twitter:card", "summary_large_image"),
      setMeta("name", "twitter:title", options.title),
      setMeta("name", "twitter:description", options.description),
      setMeta("name", "twitter:image", image),
    ];
    cleanups.push(setMeta("name", "robots", options.noindex ? "noindex, follow" : "index, follow, max-image-preview:large"));
    if (options.keywords?.length) {
      cleanups.push(setMeta("name", "keywords", options.keywords.join(", ")));
    }

    // Drop page data written into the HTML at build time (or left by the last page) before adding this page's
    document.head.querySelectorAll('script[data-seo="page"]').forEach((el) => el.remove());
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
