import Link from "next/link";
import { Brand } from "./site-chrome";
import { services } from "./content";
import { companyName } from "./seo";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-main">
          <div className="footer-identity">
            <Brand />
            <p className="footer-company-name">{companyName}</p>
            <p>
              Participant recruitment, primary data collection and AI-enabled
              research support for B2B, B2C and healthcare audiences.
            </p>
            <Link href="/contact" className="footer-contact">
              Discuss Your Research
            </Link>
          </div>
          <nav
            aria-label="Footer company navigation"
            className="footer-company"
          >
            <h2>Explore</h2>
            <Link href="/about">About Us</Link>
            <Link href="/industries">Industries</Link>
            <Link href="/methodology">Our Methodology</Link>
            <Link href="/insights">Research Insights</Link>
            <Link href="/services#specialist-recruitment">
              Recruitment &amp; AI Research
            </Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <nav
            aria-label="Footer research services"
            className="footer-capabilities"
          >
            <h2>Research Services</h2>
            <div>
              {services.map(({ slug, name }) => (
                <Link key={slug} href={`/services/${slug}`}>
                  {name}
                </Link>
              ))}
            </div>
          </nav>
        </div>
        <div className="footer-base">
          <p>
            © {new Date().getFullYear()} {companyName}. All rights reserved.
          </p>
          <nav aria-label="Legal">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-and-conditions">Terms</Link>
            <Link href="/cookie-policy">Cookies</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
