import { useEffect } from "react";

const SITE_URL = "https://firstconcept.ro";

type SEOOptions = {
  title: string;
  description?: string;
  /** Path used to build the canonical + og:url, e.g. "/despre". Defaults to "/". */
  path?: string;
  /** Set true only for pages that shouldn't be indexed (e.g. 404). */
  noindex?: boolean;
} | null;

function setMeta(selector: string, attr: string, value: string) {
  let tag = document.head.querySelector(selector) as HTMLMetaElement | HTMLLinkElement | null;
  if (!tag) {
    const isLink = selector.startsWith("link");
    tag = document.createElement(isLink ? "link" : "meta");
    if (isLink) {
      tag.setAttribute("rel", "canonical");
    } else if (selector.includes("property=")) {
      const match = selector.match(/property="([^"]+)"/);
      if (match) tag.setAttribute("property", match[1]);
    } else {
      const match = selector.match(/name="([^"]+)"/);
      if (match) tag.setAttribute("name", match[1]);
    }
    document.head.appendChild(tag);
  }
  tag.setAttribute(attr, value);
}

/**
 * Sets document.title, meta description, canonical link and robots for the
 * current route. Pass `null` to skip entirely (used by components that are
 * sometimes embedded inside a page that already manages its own SEO, e.g.
 * Gallery when rendered on the homepage instead of a dedicated route).
 */
export function useSEO(options: SEOOptions) {
  useEffect(() => {
    if (!options) return;
    const { title, description, path, noindex } = options;
    const url = SITE_URL + (path && path !== "/" ? path : "/");

    if (title) {
      document.title = title;
      setMeta('meta[property="og:title"]', "content", title);
      setMeta('meta[name="twitter:title"]', "content", title);
    }

    if (description) {
      setMeta('meta[name="description"]', "content", description);
      setMeta('meta[property="og:description"]', "content", description);
      setMeta('meta[name="twitter:description"]', "content", description);
    }

    setMeta('link[rel="canonical"]', "href", url);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[name="robots"]', "content", noindex ? "noindex" : "index, follow");
  }, [options?.title, options?.description, options?.path, options?.noindex]);
}
