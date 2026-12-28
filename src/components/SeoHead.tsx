import { useEffect } from "react";
import {
  buildCanonicalUrl,
  buildPageTitle,
  clampMetaLength,
  SITE_NAME,
} from "../lib/seo";

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  jsonLd?: Record<string, unknown>;
  noindex?: boolean;
}

function setMetaTag(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export function SeoHead({
  title,
  description,
  path,
  type = "website",
  publishedTime,
  modifiedTime,
  jsonLd,
  noindex = false,
}: SeoHeadProps) {
  useEffect(() => {
    const finalTitle = buildPageTitle(title);
    const finalDesc = clampMetaLength(description, 160);
    const origin =
      typeof window !== "undefined" ? window.location.origin : undefined;
    const canonical = buildCanonicalUrl(path, origin);

    document.title = finalTitle;
    setMetaTag("name", "description", finalDesc);
    setMetaTag("name", "robots", noindex ? "noindex, follow" : "index, follow");
    setMetaTag("property", "og:title", finalTitle);
    setMetaTag("property", "og:description", finalDesc);
    setMetaTag("property", "og:type", type);
    setMetaTag("property", "og:url", canonical);
    setMetaTag("property", "og:site_name", SITE_NAME);
    setMetaTag("name", "twitter:card", "summary_large_image");
    setMetaTag("name", "twitter:title", finalTitle);
    setMetaTag("name", "twitter:description", finalDesc);

    if (publishedTime) {
      setMetaTag("property", "article:published_time", publishedTime);
    }
    if (modifiedTime) {
      setMetaTag("property", "article:modified_time", modifiedTime);
    }

    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      document.head.appendChild(link);
    }
    link.setAttribute("href", canonical);

    const scriptId = "naturalizou-jsonld";
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (jsonLd) {
      if (!script) {
        script = document.createElement("script");
        script.id = scriptId;
        script.type = "application/ld+json";
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(jsonLd);
    } else if (script) {
      script.remove();
    }
  }, [title, description, path, type, publishedTime, modifiedTime, jsonLd, noindex]);

  return null;
}
