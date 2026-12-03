import type { Metadata } from "next";
import { RecruitmentCapabilities } from "../recruitment-capabilities";
import { pageMetadata, JsonLd, companyName } from "../seo";
import { siteUrl } from "../content";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { Check, Compass, ShieldCheck, UsersRound } from "lucide-react";
import { articles, industries, researchProcess, services } from "../content";
import { CallToAction } from "../call-to-action";
import { Reveal, MovingPhoto } from "../motion";
import { PageHero, PhotoCard } from "../page-components";
import { articlePhotos, industryPhotos, processPhotos } from "../visuals";

const pages = {
  about: {
    title: "About VMH Groups Market Research",
    text: "We work with research organisations and businesses globally, providing participant recruitment and primary data collection across B2B, B2C and healthcare audiences.",
    image: "about-hero",
    label: "About VMH Groups Market Research",
  },
  services: {
    title: "Market Research Services",
    text: "Participant recruitment, specialist audience verification and primary data collection for conventional and AI-enabled research workflows.",
    image: "directory-hero",
    label: "Research services",
  },
  methodology: {
    title: "Our Research Approach",
    text: "A considered process for choosing the right evidence, collecting it consistently and putting the findings to work.",
    image: "methodology-hero",
    label: "Our methodology",
  },
  industries: {
    title: "Industries & Research Audiences",
    text: "Choose a research approach that reflects how people make decisions in your market.",
    image: "industries-hero",
    label: "Industries we serve",
  },
  insights: {
    title: "Research Methods & Insights",
    text: "Practical thinking on research design, sampling and fieldwork.",
    image: "insights-hero",
    label: "Research insights",
  },
  "privacy-policy": {
    title: "Privacy",
    text: "How this website handles information you provide through the research enquiry form.",
    image: "",
    label: "Privacy",
  },
  "terms-and-conditions": {
    title: "Website terms",
    text: "This site describes VMH Groups Market Research’s market research capabilities and lets you prepare a project brief.",
    image: "",
    label: "Website terms",
  },
  "cookie-policy": {
    title: "Cookies",
    text: "This website does not set advertising or analytics cookies.",
    image: "",
    label: "Cookies",
  },
};

type Route = { params: Promise<{ slug: string[] }> };
const pageKeys = Object.keys(pages) as (keyof typeof pages)[];

export function generateStaticParams() {
  return [
    ...pageKeys.map((key) => ({ slug: [key] })),
    ...services.map(({ slug }) => ({ slug: ["services", slug] })),
    { slug: ["services", "cati-operations"] },
    ...articles.map(({ slug }) => ({ slug: ["insights", slug] })),
  ];
}

function resolvePage(parts: string[]) {
  const [section, key] = parts;
  const landing =
    parts.length === 1 && pageKeys.includes(section as keyof typeof pages)
      ? pages[section as keyof typeof pages]
      : undefined;
  const service =
    parts.length === 2 && section === "services"
      ? services.find(({ slug }) => slug === key)
      : undefined;
  const article =
    parts.length === 2 && section === "insights"
      ? articles.find(({ slug }) => slug === key)
      : undefined;
  return { section, landing, service, article };
}

export async function generateMetadata({ params }: Route): Promise<Metadata> {
  const { slug } = await params;
  const { landing, service, article } = resolvePage(slug);
  const title =
    slug[0] === "about"
      ? "About Us"
      : landing?.label || service?.name || article?.name;
  if (!title) return {};
  const image = service
    ? `service-${services.indexOf(service)}-hero`
    : article
      ? `article-${articles.indexOf(article)}-hero`
      : landing?.image || "home-hero-inset";
  return pageMetadata(
    title,
    landing?.text || service?.summary || article?.text || "",
    `/${slug.join("/")}`,
    image,
  );
}

export default async function InteriorPage({ params }: Route) {
  const { slug } = await params;
  if (slug.join("/") === "services/cati-operations")
    permanentRedirect("/services/cati-market-research");
  const { section, landing, service, article } = resolvePage(slug);
  if (!landing && !service && !article) notFound();
  const legal =
    section.endsWith("policy") || section === "terms-and-conditions";
  const serviceIndex = service ? services.indexOf(service) : 0;
  const articleIndex = article ? articles.indexOf(article) : 0;

  const pageUrl = new URL(`/${slug.join("/")}`, siteUrl).href;
  const pageTitle = service?.name || article?.name || landing!.title;
  const crumbs = [
    { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
    ...(service || article
      ? [
          {
            "@type": "ListItem",
            position: 2,
            name: service ? "Research Services" : "Research Insights",
            item: `${siteUrl}/${section}`,
          },
        ]
      : []),
    {
      "@type": "ListItem",
      position: service || article ? 3 : 2,
      name: pageTitle,
      item: pageUrl,
    },
  ];
  const pageSchema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "BreadcrumbList", itemListElement: crumbs },
      {
        "@type": article ? "Article" : "WebPage",
        "@id": `${pageUrl}#page`,
        url: pageUrl,
        name: pageTitle,
        ...(article
          ? {
              headline: article.name,
              author: { "@id": `${siteUrl}/#organization` },
              image: `${siteUrl}/images/article-${articleIndex}-hero.webp`,
            }
          : {}),
        isPartOf: { "@id": `${siteUrl}/#website` },
      },
      ...(service
        ? [
            {
              "@type": "Service",
              name: service.name,
              description: service.summary,
              serviceType: service.name,
              url: pageUrl,
              provider: {
                "@id": `${siteUrl}/#organization`,
                name: companyName,
              },
            },
          ]
        : []),
    ],
  };

  if (legal && landing) {
    const legalText: Record<string, string> = {
      "privacy-policy":
        "The brief builder uses the details you enter to prepare a file on your device. Where online delivery is enabled, submitting the form sends your details and brief to VMH Groups Market Research so the team can respond. Please keep sensitive personal, patient or respondent information out of the brief.",
      "terms-and-conditions":
        "Service descriptions are for general information. The scope, timing, costs and research requirements for a specific project are agreed separately.",
      "cookie-policy":
        "The public pages and brief builder work without an account. A hosting provider may process technical request data to serve the site and prevent abuse.",
    };
    return (
      <>
        <section className="interior-hero">
          <Reveal className="wrap">
            <p className="breadcrumb">
              <Link href="/">Home</Link>
            </p>
            <h1>{landing.title}</h1>
            <p>{landing.text}</p>
          </Reveal>
        </section>
        <section className="section wrap">
          <Reveal className="story">
            <p>{legalText[section]}</p>
          </Reveal>
        </section>
      </>
    );
  }

  return (
    <>
      <JsonLd data={pageSchema} />
      <PageHero
        title={service?.name || article?.name || landing!.title}
        text={service?.summary || article?.text || landing!.text}
        image={
          service
            ? `service-${serviceIndex}-hero`
            : article
              ? `article-${articleIndex}-hero`
              : landing!.image
        }
        category={
          service
            ? "Research services"
            : article
              ? article.category
              : landing!.label
        }
        parent={
          service
            ? { href: "/services", name: "All services" }
            : article
              ? { href: "/insights", name: "Insights" }
              : undefined
        }
      />

      {service && (
        <>
          <section className="section wrap editorial-split">
            <Reveal>
              <p className="eyebrow">A CLOSER LOOK</p>
              <h2>Service Overview</h2>
              <p>{service.intro}</p>
              <Link
                href={`/contact?service=${service.slug}`}
                className="button primary"
              >
                Discuss Your Study
              </Link>
            </Reveal>
            <Reveal delay={0.1}>
              <MovingPhoto
                src={`/images/service-${serviceIndex}-detail.webp`}
                alt={
                  serviceIndex === 5
                    ? "Healthcare research environment"
                    : "A research team discussing the study approach"
                }
              />
            </Reveal>
          </section>
          <section className="section soft-section">
            <div className="wrap">
              <Reveal className="section-heading">
                <div>
                  <p className="eyebrow">STUDY CAPABILITIES</p>
                  <h2>Research Methods & Capabilities</h2>
                </div>
                <p>
                  Agree the methods, audience and deliverables that your
                  decision requires.
                </p>
              </Reveal>
              <div className="method-grid">
                {service.methods.map((method, index) => (
                  <Reveal key={method} delay={index * 0.08}>
                    <div className="method-card">
                      <Check />
                      <h3>{method}</h3>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
          <section className="section wrap">
            <Reveal className="section-heading">
              <div>
                <p className="eyebrow">CONNECTED EXPERTISE</p>
                <h2>Explore related services.</h2>
              </div>
              <Link href="/services" className="text-link">
                View All Services
              </Link>
            </Reveal>
            <div className="two-photo-grid">
              {[1, 2].map((offset) => {
                const index = (serviceIndex + offset) % services.length;
                const related = services[index];
                return (
                  <Reveal key={related.slug} delay={offset * 0.08}>
                    <PhotoCard
                      href={`/services/${related.slug}`}
                      image={`service-${serviceIndex}-related-${offset - 1}`}
                      title={related.name}
                      text={related.summary}
                    />
                  </Reveal>
                );
              })}
            </div>
          </section>
        </>
      )}

      {article && (
        <>
          <section className="section wrap article-reading">
            <Reveal>
              <article className="story">
                <p className="eyebrow">{article.category}</p>
                <h2>Research Applications</h2>
                {article.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <Link href="/insights" className="text-link">
                  Back to All Insights
                </Link>
              </article>
            </Reveal>
            <Reveal className="article-aside" delay={0.12}>
              <MovingPhoto
                src={`/images/article-${articleIndex}-aside.webp`}
                alt="Colleagues exploring a research question"
              />
              <h3>A question worth exploring?</h3>
              <p>
                Talk to us about the audience and evidence your project needs.
              </p>
              <Link href="/contact" className="text-link">
                Discuss Your Research
              </Link>
            </Reveal>
          </section>
          <section className="section soft-section">
            <div className="wrap">
              <Reveal className="section-heading">
                <h2>Related Research Topics</h2>
              </Reveal>
              <div className="two-photo-grid">
                {articles
                  .filter((item) => item.slug !== article.slug)
                  .slice(0, 2)
                  .map((item, relatedIndex) => (
                    <Reveal key={item.slug}>
                      <PhotoCard
                        href={`/insights/${item.slug}`}
                        image={`article-${articleIndex}-related-${relatedIndex}`}
                        title={item.name}
                        text={item.text}
                        category={item.category}
                        action="Read Insight"
                      />
                    </Reveal>
                  ))}
              </div>
            </div>
          </section>
        </>
      )}

      {landing && section === "services" && (
        <RecruitmentCapabilities detailed />
      )}
      {landing && section === "services" && (
        <section className="section wrap">
          <Reveal className="section-heading">
            <div>
              <p className="eyebrow">OUR CAPABILITIES</p>
              <h2>Qualitative, Quantitative & Analytical Services</h2>
            </div>
            <p>
              Combine services or choose focused support at the stage you need.
            </p>
          </Reveal>
          <div className="two-photo-grid">
            {services.map((item, index) => (
              <Reveal key={item.slug} delay={(index % 2) * 0.1}>
                <PhotoCard
                  href={`/services/${item.slug}`}
                  image={`directory-service-${index}`}
                  title={item.name}
                  text={item.summary}
                  action="Explore Service"
                />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {landing && section === "about" && <RecruitmentCapabilities />}
      {landing && section === "industries" && (
        <section className="section wrap industry-stories">
          {industries.map((industry, index) => (
            <div
              className={`editorial-split ${index % 2 ? "reverse-split" : ""}`}
              key={industry.name}
            >
              <Reveal>
                <MovingPhoto
                  src={`/images/${industryPhotos[index]}.webp`}
                  alt={industry.name}
                />
              </Reveal>
              <Reveal delay={0.1}>
                <p className="eyebrow">AUDIENCE PERSPECTIVES</p>
                <h2>{industry.name}</h2>
                <p>{industry.text}</p>
                <p>
                  Shape the study around who you need to hear from, the
                  questions you need answered and the context in which decisions
                  are made.
                </p>
                <Link href="/contact" className="button primary">
                  Plan Your Research
                </Link>
              </Reveal>
            </div>
          ))}
        </section>
      )}

      {landing && section === "methodology" && (
        <>
          <section className="section wrap">
            <Reveal className="center-heading">
              <p className="eyebrow">FROM BRIEF TO FINDINGS</p>
              <h2>A Structured Research Process</h2>
              <p>
                Each stage connects the business question to the evidence your
                team can act on.
              </p>
            </Reveal>
            <div className="two-photo-grid">
              {researchProcess.map((stage, index) => (
                <Reveal key={stage.name} delay={(index % 2) * 0.1}>
                  <div className="visual-article process-photo-card">
                    <MovingPhoto
                      src={`/images/${processPhotos[index]}.webp`}
                      alt={stage.name}
                    />
                    <div className="article-body">
                      <h3>{stage.name}</h3>
                      <p>{stage.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>
          <section className="section soft-section">
            <div className="wrap editorial-split">
              <Reveal>
                <p className="eyebrow">QUALITY THROUGHOUT</p>
                <h2>Data Quality & Confidentiality</h2>
                <p>
                  Set screening criteria before recruitment, monitor fieldwork
                  as it happens and explain the limits of the evidence alongside
                  the findings.
                </p>
                <Link href="/services" className="text-link">
                  Explore Research Services
                </Link>
              </Reveal>
              <Reveal>
                <MovingPhoto
                  src="/images/methodology-detail.webp"
                  alt="Research data prepared for analysis"
                />
              </Reveal>
            </div>
          </section>
        </>
      )}

      {landing && section === "insights" && (
        <section className="section wrap">
          <Reveal className="section-heading">
            <div>
              <p className="eyebrow">FROM THE RESEARCH DESK</p>
              <h2>Ideas for your next study.</h2>
            </div>
          </Reveal>
          <div className="two-photo-grid">
            {articles.map((item, index) => (
              <Reveal key={item.slug} delay={(index % 2) * 0.1}>
                <PhotoCard
                  href={`/insights/${item.slug}`}
                  image={articlePhotos[index]}
                  title={item.name}
                  text={item.text}
                  category={item.category}
                  action="Read Insight"
                />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {landing && section === "about" && (
        <>
          <section className="section wrap editorial-split">
            <Reveal>
              <p className="eyebrow">WHO WE ARE</p>
              <h2>Independent Research & Analysis</h2>
              <p>
                VMH Groups Market Research works with research organisations and
                businesses globally. We provide participant recruitment,
                specialist audience access and primary data collection across
                B2B, B2C and healthcare audiences.
              </p>
              <p>
                Our capabilities support online surveys, recorded video and
                audio interviews, IDIs, focus groups, conversational research
                and AI-assisted qualitative studies, with audience screening
                aligned to the brief.
              </p>
              <Link href="/services" className="button primary">
                Discover Our Services
              </Link>
            </Reveal>
            <Reveal>
              <MovingPhoto
                src="/images/about-detail-0.webp"
                alt="Professionals listening and exchanging perspectives"
              />
            </Reveal>
          </section>
          <section className="section soft-section">
            <div className="wrap">
              <Reveal className="center-heading">
                <p className="eyebrow">HOW WE WORK</p>
                <h2>Quality, Integrity & Client Service</h2>
              </Reveal>
              <div className="method-grid">
                {[
                  {
                    name: "Listen closely",
                    text: "Understand the decision before designing the study.",
                    Icon: UsersRound,
                  },
                  {
                    name: "Work with care",
                    text: "Build screening, monitoring and review into fieldwork.",
                    Icon: ShieldCheck,
                  },
                  {
                    name: "Make it clear",
                    text: "Explain what the findings mean and where their limits lie.",
                    Icon: Compass,
                  },
                ].map(({ name, text, Icon }, index) => (
                  <Reveal key={name} delay={index * 0.1}>
                    <div className="method-card">
                      <Icon />
                      <h3>{name}</h3>
                      <p>{text}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
          <section className="section wrap editorial-split reverse-split">
            <Reveal>
              <MovingPhoto
                src="/images/about-detail-1.webp"
                alt="A team combining different perspectives"
              />
            </Reveal>
            <Reveal>
              <p className="eyebrow">PERSPECTIVES THAT MATTER</p>
              <h2>Our Vision</h2>
              <p>
                From everyday consumer choices to specialist professional
                decisions, research becomes more useful when it reflects the
                environment in which people live and work.
              </p>
              <Link href="/industries" className="text-link">
                Explore Our Industries
              </Link>
            </Reveal>
          </section>
        </>
      )}
      <Reveal>
        <CallToAction service={service?.slug} />
      </Reveal>
    </>
  );
}
