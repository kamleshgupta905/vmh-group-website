import type { Metadata } from "next";
import { siteUrl } from "./content";

export const companyName = "VMH Groups Market Research";

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  image = "home-hero-inset",
): Metadata {
  const url = new URL(path, siteUrl).href;
  const socialTitle = `${title} | ${companyName}`;
  const socialImage = {
    url: new URL(`/images/${image}.webp`, siteUrl).href,
    alt: `${title} — ${companyName}`,
  };
  return {
    title: { absolute: socialTitle },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title: socialTitle,
      description,
      url,
      siteName: companyName,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [socialImage],
    },
  };
}

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
