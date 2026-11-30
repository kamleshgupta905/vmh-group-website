import type { MetadataRoute } from "next";
import { articles, services, siteUrl } from "./content";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "about", "services", "industries", "methodology", "insights", "contact", "privacy-policy", "cookie-policy", "terms-and-conditions"];
  paths.push(...services.map(({ slug }) => `services/${slug}`), ...articles.map(({ slug }) => `insights/${slug}`));
  return paths.map((path) => ({ url: new URL(`/${path}`, siteUrl).href }));
}
