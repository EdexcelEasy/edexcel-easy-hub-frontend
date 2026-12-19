import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useSeo } from "@/hooks/use-seo";
import type { SeoOptions } from "@/lib/seo-config";

/**
 * Keeps the page title, description, canonical link and structured data in step with the current page.
 * The page list is loaded separately because it includes every past paper link; the HTML built for each
 * page already carries the same details, so nothing is missing while it loads.
 */
const RouteSeo = () => {
  const { pathname } = useLocation();
  const [seo, setSeo] = useState<SeoOptions | null>(null);

  useEffect(() => {
    let cancelled = false;
    import("@/data/routeSeo").then(({ getRouteSeo }) => {
      if (!cancelled) setSeo(getRouteSeo(pathname));
    });
    return () => {
      cancelled = true;
    };
  }, [pathname]);

  useSeo(seo);
  return null;
};

export default RouteSeo;
