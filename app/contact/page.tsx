import type { Metadata } from "next";
import { services } from "../content";
import { BriefForm } from "./brief-form";
import { PageHero } from "../page-components";
import { Reveal, MovingPhoto } from "../motion";

export const metadata: Metadata = {
  title: "Contact",
  alternates: { canonical: "/contact" },
};

export default async function Contact({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; type?: string }>;
}) {
  const { service, type } = await searchParams;
  const panel = type === "panel";
  const selection = services.some(({ slug }) => slug === service)
    ? service
    : undefined;

  return (
    <>
      <PageHero
        title={
          panel
            ? "Join Our Research Panel"
            : "Discuss Your Research Requirements"
        }
        text={
          panel
            ? "Tell us a little about yourself and your interest in taking part in research."
            : "Tell us what you need to learn, who you need to reach and when you need answers."
        }
        image={panel ? "panel-hero" : "contact-hero"}
        category={panel ? "Join our research panel" : "Contact VMH Group"}
      />
      <section className="wrap section contact-grid enriched-contact">
        <Reveal className="contact-context">
          <p className="eyebrow">
            {panel ? "PANEL INTEREST" : "PROJECT BRIEF"}
          </p>
          <h2>
            {panel ? "Take part in research." : "Tell us about your project."}
          </h2>
          <p>
            {panel
              ? "Describe the kinds of studies you would be interested in. Please leave out sensitive personal information."
              : "Helpful details include your business question, target audience, markets and desired timeline."}
          </p>
          <MovingPhoto
            src={`/images/${panel ? "panel-detail" : "contact-detail"}.webp`}
            alt="Professionals working through research questions"
          />
          <h3>
            {panel
              ? "A thoughtful first step."
              : "What to include in your brief"}
          </h3>
          <ul>
            <li>
              {panel
                ? "Your research interests"
                : "The decision you need to make"}
            </li>
            <li>
              {panel
                ? "The best way to reach you"
                : "The people you want to hear from"}
            </li>
            <li>
              {panel
                ? "Any relevant professional background"
                : "Your markets and timing"}
            </li>
          </ul>
        </Reveal>
        <Reveal delay={0.12}>
          <BriefForm
            initialService={selection}
            panel={panel}
            canSend={Boolean(process.env.CONTACT_WEBHOOK_URL)}
          />
        </Reveal>
      </section>
    </>
  );
}
