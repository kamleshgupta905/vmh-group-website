"use client";

import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { services } from "./content";

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="VMH Group home">
      <Image
        className="brand-logo"
        src="/images/vmh-logo.png"
        alt="VMH Group"
        width={360}
        height={180}
        priority
      />
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [solutions, setSolutions] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    setOpen(false);
    setSolutions(false);
  }, [pathname]);
  return (
    <header className="site-header">
      <div className="utility">
        <div className="wrap utility-inner">
          <span>Global Market Research &amp; Insights</span>
          <Link href="/contact?type=panel">Join Our Panel</Link>
        </div>
      </div>
      <div
        className="wrap nav-bar"
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setOpen(false);
            setSolutions(false);
          }
        }}
      >
        <Brand />
        <button
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="site-nav"
          className={open ? "nav-links is-open" : "nav-links"}
          aria-label="Main navigation"
        >
          <div className="nav-solutions">
            <button
              aria-expanded={solutions}
              aria-controls="solutions-menu"
              onClick={() => setSolutions(!solutions)}
            >
              Solutions <ChevronDown size={15} />
            </button>
            {solutions && (
              <div className="mega" id="solutions-menu">
                {services.map(({ slug, name }) => (
                  <Link
                    key={slug}
                    href={`/services/${slug}`}
                    onClick={() => {
                      setSolutions(false);
                      setOpen(false);
                    }}
                  >
                    {name}
                  </Link>
                ))}
                <Link
                  href="/services"
                  onClick={() => {
                    setSolutions(false);
                    setOpen(false);
                  }}
                >
                  View all services
                </Link>
              </div>
            )}
          </div>
          <Link href="/industries">Industries</Link>
          <Link href="/methodology">Methodology</Link>
          <Link href="/insights">Insights</Link>
          <Link href="/about">About</Link>
          <Link href="/contact" className="button primary mobile-contact">
            Talk to an Expert
          </Link>
        </nav>
        <Link href="/contact" className="button primary desktop-contact">
          Talk to an Expert
        </Link>
      </div>
    </header>
  );
}
