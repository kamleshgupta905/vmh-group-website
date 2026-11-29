import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { CTASection } from "@/components/ui/CTASection";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServicesShowcase } from "@/components/home/ServicesShowcase";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About VMH Group",
  description:
    "VMH Group is a full-service market research company. Our mission, values, research philosophy and the way we approach evidence, quality and client partnership.",
  path: "/about",
  image: "/images/team-collaboration.jpg",
});

const values = [
  {
    title: "Rigour",
    image: "/images/data-analytics.jpg",
    description:
      "The method has to survive scrutiny. We document decisions, test assumptions and state the limits of what a sample can support.",
  },
  {
    title: "Clarity",
    image: "/images/solution-concept.jpg",
    description:
      "Research that cannot be understood will not be used. We write for the people making the decision, not for the file.",
  },
  {
    title: "Independence",
    image: "/images/interview-fieldwork.jpg",
    description:
      "The finding is the finding. We report what the evidence shows, including when it contradicts an expected answer.",
  },
  {
    title: "Confidentiality",
    image: "/images/qualitative-interview.jpg",
    description:
      "Client plans and respondent identities are protected by design, not by policy alone.",
  },
  {
    title: "Practicality",
    image: "/images/solution-track.jpg",
    description:
      "A programme should fit the decision and the timetable. We scope to what will be used, not to what could be sold.",
  },
];

const approach = [
  "Agree the decision and what evidence would change it",
  "Choose the simplest method that answers the question properly",
  "Specify audiences in writing, with exclusions",
  "Monitor data quality while field is live, not after",
  "Report fact, inference and recommendation separately",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About VMH Group"
        title={
          <>
            A research company built around the{" "}
            <em className="font-serif font-normal italic text-ink-700">
              decision
            </em>
            , not the deliverable.
          </>
        }
        lead="VMH Group is a full-service market research company. We design and deliver qualitative, quantitative and analytical programmes — online, by telephone and in person — for organisations that need evidence they can stand behind."
        breadcrumbs={[{ label: "About" }]}
        image="/images/about-studio.jpg"
        imageAlt="A research studio with three researchers collaborating around a light oak table"
        meta={[
          { label: "Discipline", value: "Market research" },
          { label: "Modes", value: "Online, CATI, CAWI, in person" },
          { label: "Scope", value: "Design to reporting" },
        ]}
      />

      <Section>
        <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-20">
          <Reveal>
            <p className="eyebrow text-accent-700">Company introduction</p>
            <h2 className="t-h2 mt-5 font-semibold text-ink-900">
              Research capability, held together by one team.
            </h2>
            <div className="mt-6 space-y-5 text-[1.02rem] leading-relaxed text-muted">
              <p>
                Most research problems are not caused by a missing method. They
                are caused by a gap between the people who design the study, the
                people who run it and the people who interpret it. Each hand-off
                is an opportunity for the question to change shape.
              </p>
              <p>
                VMH Group is structured to remove those hand-offs. Discovery,
                questionnaire and guide design, sample specification, fieldwork,
                validation, analysis and reporting are delivered by one
                accountable team. When something in the field behaves
                differently from the plan, the people who can fix it are the
                people who already know why the plan was written that way.
              </p>
              <p>
                We work across consumer, B2B, healthcare and service
                environments, combining qualitative depth with representative
                quantitative measurement where the decision requires both.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl2 bg-sand-100">
                <Image
                  src="/images/team-collaboration.jpg"
                  alt="A VMH research team reviewing printed study findings together"
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 -z-10 h-2/3 w-2/3 rounded-xl2 border border-accent-600/20"
              />
            </div>
          </Reveal>
        </div>
      </Section>

      <Section tone="ink">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="h-full rounded-xl2 border border-white/10 bg-white/[0.04] p-8">
              <p className="eyebrow text-accent-200">Mission</p>
              <p className="mt-5 font-serif text-[1.5rem] leading-snug text-sand-50">
                To make reliable evidence accessible enough that every
                significant business decision can rest on it.
              </p>
              <p className="mt-5 text-[0.92rem] leading-relaxed text-sand-50/60">
                That means research designed for the decision in front of the
                business — properly sampled, honestly reported and delivered
                within a timetable that still matters when it arrives.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="h-full rounded-xl2 border border-white/10 bg-white/[0.04] p-8">
              <p className="eyebrow text-accent-200">Vision</p>
              <p className="mt-5 font-serif text-[1.5rem] leading-snug text-sand-50">
                A market where research is judged by the quality of the decision
                it improved — not by the thickness of the report.
              </p>
              <p className="mt-5 text-[0.92rem] leading-relaxed text-sand-50/60">
                We want clients to be able to trace any conclusion back to the
                data, the method and the reasoning that produced it, and to act
                on it without needing to take our word for it.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section tone="white">
        <SectionHeading
          eyebrow="Core values"
          title="Five commitments that shape how we work."
          description="These are operating principles rather than slogans — each one changes a decision we make during a programme."
        />
        <div className="mt-12 grid gap-px overflow-hidden rounded-xl2 border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {values.map((value, index) => (
            <Reveal key={value.title} delay={index * 0.05} className="bg-white">
              <div className="h-full bg-white">
                <div className="relative aspect-[16/9] overflow-hidden bg-sand-100">
                  <Image
                    src={value.image}
                    alt=""
                    aria-hidden="true"
                    fill
                    sizes="(max-width: 768px) 50vw, 20vw"
                    className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
                  />
                </div>
                <div className="p-6">
                <span className="text-[0.7rem] font-semibold tabular-nums text-accent-700">
                  0{index + 1}
                </span>
                <h3 className="mt-3 text-[1rem] font-semibold text-ink-900">
                  {value.title}
                </h3>
                <p className="mt-2.5 text-[0.85rem] leading-relaxed text-muted">
                  {value.description}
                </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="sand">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <Reveal>
              <p className="eyebrow text-accent-700">Research philosophy</p>
              <h2 className="t-h2 mt-5 font-semibold text-ink-900">
                Fit the method to the question.
              </h2>
              <p className="mt-5 text-[1.02rem] leading-relaxed text-muted">
                A depth interview cannot tell you how many. A survey cannot tell
                you why the answer was not on the list. The discipline is
                knowing which one the decision needs — and being honest when a
                cheaper or shorter design would do the job.
              </p>
              <p className="mt-4 text-[1.02rem] leading-relaxed text-muted">
                Our business approach follows from that: agree the decision,
                define the audience precisely, collect and validate carefully,
                then analyse and report with the method visible alongside the
                finding.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <div className="rounded-xl2 border border-line bg-sand-50 p-7 sm:p-8">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-accent-700">
                Our business approach
              </p>
              <ul className="mt-5 space-y-4">
                {approach.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-accent-50 text-accent-700">
                      <Check className="size-3" strokeWidth={2.5} />
                    </span>
                    <span className="text-[0.92rem] leading-relaxed text-ink-800">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 border-t border-line pt-5">
                <p className="text-[0.8rem] leading-relaxed text-muted">
                  Quality commitment: every programme carries documented
                  screening, validation and weighting, reviewed by someone who
                  did not produce the work.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <ServicesShowcase />

      <Section tone="default" size="compact">
        <div className="grid gap-8 rounded-xl2 border border-line bg-white p-8 sm:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow text-accent-700">Why businesses choose us</p>
            <h2 className="t-h3 mt-4 font-semibold text-ink-900">
              Continuity, documentation and an honest answer.
            </h2>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="grid gap-5 sm:grid-cols-2">
              {[
                "The same team designs, delivers and reports the study.",
                "Every sample decision is documented and explainable.",
                "Findings are reported with their limitations, not despite them.",
                "Programmes are scoped to the decision, not to the invoice.",
              ].map((item) => (
                <p
                  key={item}
                  className="border-l border-accent-600/30 pl-4 text-[0.9rem] leading-relaxed text-muted"
                >
                  {item}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      <CTASection
        title="Want the full picture before you brief?"
        description="We are happy to walk through how a programme would be designed for your decision — including the parts that are harder to guarantee."
        secondaryHref="/methodology"
        secondaryLabel="How we work"
      />
    </>
  );
}
