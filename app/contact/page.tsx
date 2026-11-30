import type { Metadata } from "next";
import Link from "next/link";
import { services } from "../content";
import { BriefForm } from "./brief-form";

export const metadata: Metadata = { title: "Contact", alternates: { canonical: "/contact" } };

export default async function Contact({ searchParams }: { searchParams: Promise<{ service?: string; type?: string }> }) {
  const { service, type } = await searchParams;
  const panel = type === "panel";
  const selection = services.some(({ slug }) => slug === service) ? service : undefined;
  return <>
    <section className="interior-hero"><div className="wrap">
      <p className="breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span>{panel ? "Research panel" : "Contact"}</span></p>
      <h1>{panel ? "Join our research panel." : "Let’s talk research."}</h1>
      <p>{panel ? "Tell us a little about yourself and your interest in taking part in research." : "Tell us what you need to learn, who you need to reach and when you need answers."}</p>
    </div></section>
    <section className="wrap section contact-grid">
      <div><p className="eyebrow">{panel ? "PANEL INTEREST" : "PROJECT BRIEF"}</p><h2>{panel ? "Take part in research." : "Tell us about your project."}</h2><p>{panel ? "You can describe the kinds of studies you would be interested in. Please leave out any sensitive personal information." : "Helpful details include your business question, target audience, markets and desired timeline."}</p></div>
      <BriefForm initialService={selection} panel={panel} canSend={Boolean(process.env.CONTACT_WEBHOOK_URL)} />
    </section>
  </>;
}
