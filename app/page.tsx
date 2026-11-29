import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { Solutions } from "@/components/home/Solutions";
import { ServicesShowcase } from "@/components/home/ServicesShowcase";
import { WhyUs } from "@/components/home/WhyUs";
import { MethodologyRail } from "@/components/home/MethodologyRail";
import { QualitySection } from "@/components/home/QualitySection";
import { FieldworkStrip } from "@/components/home/FieldworkStrip";
import { IndustriesPreview } from "@/components/home/IndustriesPreview";
import { StatsBand } from "@/components/home/StatsBand";
import { Testimonials } from "@/components/home/Testimonials";
import { InsightsPreview } from "@/components/home/InsightsPreview";
import { CTASection } from "@/components/ui/CTASection";
import { Marquee } from "@/components/ui/Marquee";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "VMH Group — Market Research, Analytics and Evidence for Better Decisions",
  description: site.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee items={services.map((service) => service.name)} />
      <Intro />
      <Solutions />
      <ServicesShowcase />
      <WhyUs />
      <MethodologyRail />
      <QualitySection />
      <FieldworkStrip />
      <IndustriesPreview />
      <StatsBand />
      <Testimonials />
      <InsightsPreview />
      <CTASection />
    </>
  );
}
