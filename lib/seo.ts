import type { Metadata } from "next";

export const origin = "https://jeevandeep.me";
export const name = "Jeevan Deep Borugadda";

export function pageMeta(path: string, title: string, description: string): Metadata {
  const url = new URL(path, origin).href;
  const images = [{ url: origin + "/headshot.png", alt: name }];
  return {
    title, description, alternates: { canonical: url },
    openGraph: { type: path === "/" ? "profile" : "website", siteName: name, title, description, url, images },
    twitter: { card: "summary", title, description, images },
  };
}
