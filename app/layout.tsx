import type { Metadata, Viewport } from "next";
import { Header } from "./site-chrome";
import { Footer } from "./footer";
import { description, siteUrl } from "./content";
import { companyName, JsonLd } from "./seo";
import "./globals.css";
import "./typography.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${companyName} | Global Research & Insights`,
    template: `%s | ${companyName}`,
  },
  description,
  applicationName: companyName,
  creator: companyName,
  publisher: companyName,
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: companyName,
    title: companyName,
    description,
    url: siteUrl,
    images: [{ url: "/images/home-hero-inset.webp", alt: companyName }],
  },
  twitter: {
    card: "summary_large_image",
    title: companyName,
    description,
    images: ["/images/home-hero-inset.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0056b8",
  width: "device-width",
  initialScale: 1,
};

const organizationId = `${siteUrl}/#organization`;
const websiteId = `${siteUrl}/#website`;
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: companyName,
      url: siteUrl,
      description,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/images/vmh-logo.png`,
      },
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: companyName,
      url: siteUrl,
      inLanguage: "en",
      publisher: { "@id": organizationId },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <JsonLd data={schema} />
      </body>
    </html>
  );
}
