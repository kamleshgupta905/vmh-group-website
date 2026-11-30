import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Brand, Header } from "./site-chrome";
import { description, services, siteUrl } from "./content";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "VMH Group | Global Market Research & Insights",
    template: "%s | VMH Group",
  },
  description,
  openGraph: {
    type: "website",
    siteName: "VMH Group",
    description,
    images: ["/images/research-team.webp"],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0056b8" };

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
        <footer className="footer">
          <div className="wrap">
            <div className="footer-columns">
              <div>
                <Brand />
                <p>
                  Global market research, fieldwork and analytics for better
                  business decisions.
                </p>
              </div>
              <div>
                <h2>Research services</h2>
                <div className="footer-services">
                  {services.map(({ slug, name }) => (
                    <Link key={slug} href={`/services/${slug}`}>
                      {name}
                    </Link>
                  ))}
                </div>
              </div>
              <div>
                <h2>Company</h2>
                <Link href="/about">About VMH Group</Link>
                <Link href="/methodology">Our methodology</Link>
                <Link href="/insights">Insights</Link>
                <Link href="/contact">Contact</Link>
                <Link href="/contact?type=panel">Join our panel</Link>
              </div>
            </div>
            <div className="footer-end">
              <span>© {new Date().getFullYear()} VMH Group</span>
              <div>
                <Link href="/privacy-policy">Privacy</Link>
                <Link href="/terms-and-conditions">Terms</Link>
                <Link href="/cookie-policy">Cookies</Link>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
