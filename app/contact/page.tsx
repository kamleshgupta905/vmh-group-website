import { permanentRedirect } from "next/navigation";
import { pageMetadata } from "../seo";
import { services } from "../content";
import { BriefForm } from "./brief-form";
import { PageHero } from "../page-components";
import { Reveal, MovingPhoto } from "../motion";

export const metadata = pageMetadata(
  "Contact",
  "Discuss your market research objectives, audiences and project requirements with VMH Groups Market Research.",
  "/contact",
  "contact-hero",
);

export default async function Contact({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; type?: string }>;
}) {
  const { service, type } = await searchParams;
  if (type === "panel") permanentRedirect("/contact");
  const selection = services.some(({ slug }) => slug === service)
    ? service
    : undefined;

  return (
    <>
      <PageHero
        title="Discuss Your Research Requirements"
        text="Tell us what you need to learn, who you need to reach and when you need answers."
        image="contact-hero"
        category="Contact VMH Groups Market Research"
      />
      <section className="wrap section contact-grid enriched-contact">
        <Reveal className="contact-context">
          <p className="eyebrow">PROJECT BRIEF</p>
          <h2>Tell us about your project.</h2>
          <p>
            Helpful details include your business question, target audience,
            markets and desired timeline.
          </p>
          <MovingPhoto
            src="/images/contact-detail.webp"
            alt="Professionals working through research questions"
          />
          <h3>What to include in your brief</h3>
          <ul>
            <li>The decision you need to make</li>
            <li>The people you want to hear from</li>
            <li>Your markets and timing</li>
          </ul>
        </Reveal>
        <Reveal delay={0.12}>
          <BriefForm
            initialService={selection}
            canSend={Boolean(process.env.CONTACT_WEBHOOK_URL)}
          />
        </Reveal>
      </section>
    </>
  );
}
