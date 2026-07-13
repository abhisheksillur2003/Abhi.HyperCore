import type { Metadata } from "next";
import { site } from "@/content/site";

const description = site.valueProp;

/** Base metadata shared across the app. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.brand} · ${site.name}`,
    template: `%s · ${site.brand}`,
  },
  description,
  keywords: [
    "Software Engineer",
    "AI Engineer",
    "Full Stack Developer",
    "System Design",
    "Next.js",
    "React",
    "TypeScript",
    site.name,
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: site.url },
  openGraph: {
    type: "website",
    url: site.url,
    title: `${site.brand} · ${site.name}`,
    description,
    siteName: site.brand,
    images: [{ url: `${site.url}/og.png`, width: 1200, height: 630, alt: site.brand }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.brand} · ${site.name}`,
    description,
    images: [`${site.url}/og.png`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

/** Person + Website JSON-LD for rich results. */
export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: site.url,
    email: site.email,
    jobTitle: site.roles[0],
    description,
    sameAs: site.socials
      .filter((s) => s.href.startsWith("http"))
      .map((s) => s.href),
    knowsAbout: [
      "Software Engineering",
      "Artificial Intelligence",
      "Distributed Systems",
      "Full Stack Development",
    ],
  };
}
