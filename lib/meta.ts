import type { Metadata } from "next";

/**
 * Metadata for a top-level page. A page's openGraph and twitter objects replace
 * the layout's whole, so each page states its own title and description here.
 * Otherwise every share preview repeats the home page.
 */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const full = `${title} — Swivel Studio`;
  // The file-based card in app/opengraph-image.tsx is dropped once a page sets
  // openGraph, so it's named here too.
  const images = [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Swivel Studio. Branding and visual design, Seattle." }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: "Swivel Studio", url: path, title: full, description, images },
    twitter: { card: "summary_large_image", title: full, description, images },
  };
}
