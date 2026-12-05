import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_URL = "https://eduardomartins.dev";
const OG_IMAGE = `${SITE_URL}/logo512.png`;

interface DocumentMeta {
  title: string;
  description?: string;
}

const upsertMeta = (kind: "name" | "property", key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${kind}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(kind, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

const upsertCanonical = (href: string) => {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
};

/**
 * Mantém título e meta tags (description, Open Graph, Twitter, canonical) em
 * sincronia com a rota atual. Como o app é client-side, isto beneficia o
 * Google e a aba do navegador; scrapers que não executam JS (LinkedIn,
 * WhatsApp) continuam lendo as tags estáticas do index.html.
 */
const useDocumentMeta = ({ title, description }: DocumentMeta) => {
  const { pathname } = useLocation();

  useEffect(() => {
    const url = `${SITE_URL}${pathname === "/" ? "" : pathname}`;

    document.title = title;
    upsertMeta("property", "og:title", title);
    upsertMeta("name", "twitter:title", title);

    if (description) {
      upsertMeta("name", "description", description);
      upsertMeta("property", "og:description", description);
      upsertMeta("name", "twitter:description", description);
    }

    upsertMeta("property", "og:url", url);
    upsertMeta("property", "og:image", OG_IMAGE);
    upsertMeta("name", "twitter:image", OG_IMAGE);
    upsertCanonical(url);
  }, [title, description, pathname]);
};

export default useDocumentMeta;
