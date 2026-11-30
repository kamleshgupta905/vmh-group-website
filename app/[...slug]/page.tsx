import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound, permanentRedirect } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { articles, industries, researchProcess, services } from "../content";
import { CallToAction } from "../call-to-action";

const pages = {
  about: { title: "About VMH Group", text: "We help teams make decisions with research designed around their audiences, questions and markets." },
  services: { title: "Research services", text: "Explore ways to recruit, listen, measure and interpret evidence across markets." },
  methodology: { title: "Our methodology", text: "A clear process for choosing the right evidence, collecting it consistently and putting the findings to work." },
  industries: { title: "Industries we serve", text: "Choose a research approach that reflects how people make decisions in your market." },
  insights: { title: "Research insights", text: "Practical perspectives on research design, sampling and fieldwork." },
  "privacy-policy": { title: "Privacy", text: "How this website handles information you provide through the research enquiry form." },
  "terms-and-conditions": { title: "Website terms", text: "This site describes VMH Group’s market research capabilities and lets you prepare a project brief." },
  "cookie-policy": { title: "Cookies", text: "This website does not set advertising or analytics cookies." },
};

type Route = { params: Promise<{ slug: string[] }> };
const serviceImages = ["interview", "collaboration", "technology", "research", "analytics", "healthcare", "consumer", "analytics"];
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
  const landing = parts.length === 1 && pageKeys.includes(section as keyof typeof pages) ? pages[section as keyof typeof pages] : undefined;
  const service = parts.length === 2 && section === "services" ? services.find(({ slug }) => slug === key) : undefined;
  const article = parts.length === 2 && section === "insights" ? articles.find(({ slug }) => slug === key) : undefined;
  return { section, landing, service, article };
}

export async function generateMetadata({ params }: Route): Promise<Metadata> {
  const { slug } = await params;
  const { landing, service, article } = resolvePage(slug);
  return { title: landing?.title || service?.name || article?.name, description: landing?.text || service?.summary || article?.text, alternates: { canonical: `/${slug.join("/")}` } };
}

export default async function InteriorPage({ params }: Route) {
  const { slug } = await params;
  if (slug.join("/") === "services/cati-operations") permanentRedirect("/services/cati-market-research");
  const { section, landing, service, article } = resolvePage(slug);
  if (!landing && !service && !article) notFound();
  return <>
    <section className="interior-hero"><div className="wrap">
      <p className="breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span>{service ? <Link href="/services">Research services</Link> : article ? <Link href="/insights">Insights</Link> : <span>{landing?.title}</span>}</p>
      <h1>{service?.name || article?.name || landing?.title}</h1><p>{service?.summary || article?.text || landing?.text}</p>
    </div></section>
    <section className="section wrap">
      {(service || article || section === "about" || section === "industries") && <div className="interior-photo"><Image src={`/images/${service ? serviceImages[services.indexOf(service)] : section === "about" ? "research" : section === "industries" ? "consumer" : "collaboration"}.webp`} alt={service?.name || article?.name || landing?.title || "Market research"} fill sizes="(max-width: 700px) 100vw, 90vw" /></div>}
      {service && <div className="story"><span className="icon-box"><service.icon size={26} /></span><h2>How it works</h2><p>{service.intro}</p><h2>What the study can include</h2><ul>{service.methods.map((method) => <li key={method}>{method}</li>)}</ul><Link className="text-link" href="/services">View all research services</Link></div>}
      {article && <article className="story"><p className="eyebrow">{article.category}</p>{article.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<Link className="text-link" href="/insights">Back to all insights</Link></article>}
      {landing && section === "services" && <div className="service-grid">{services.map(({ slug, name, summary, icon: Icon }) => <Link key={slug} className="service-card" href={`/services/${slug}`}><span className="icon-box"><Icon size={26} /></span><h2>{name}</h2><p>{summary}</p><ArrowUpRight className="card-link" size={19} aria-hidden="true" /></Link>)}</div>}
      {landing && section === "industries" && <div className="article-grid">{industries.map(({ name, text }) => <div className="article-card" key={name}><h2>{name}</h2><p>{text}</p></div>)}</div>}
      {landing && section === "methodology" && <ol className="process-list">{researchProcess.map(({ name, text }) => <li key={name}><h2>{name}</h2><p>{text}</p></li>)}</ol>}
      {landing && section === "insights" && <div className="article-grid">{articles.map(({ slug, name, category, text }) => <Link className="article-card" key={slug} href={`/insights/${slug}`}><span>{category}</span><h2>{name}</h2><p>{text}</p><ArrowUpRight size={20} aria-hidden="true" /></Link>)}</div>}
      {landing && section === "about" && <div className="story"><h2>Market research from brief to findings</h2><p>VMH Group brings together qualitative research, survey fieldwork, audience recruitment and analysis. We help you decide which approach fits your question and turn the findings into evidence you can use.</p><p>We cover consumer, business and healthcare audiences with study-specific screening and checks throughout fieldwork.</p><Link className="text-link" href="/services">See our research services</Link></div>}
      {landing && section === "privacy-policy" && <div className="story"><p>The brief builder uses the details you enter to prepare a file on your device. Where online delivery is enabled, submitting the form sends your details and brief to VMH Group so the team can respond. Please keep sensitive personal, patient or respondent information out of the brief.</p></div>}
      {landing && section === "terms-and-conditions" && <div className="story"><p>Service descriptions are for general information. The scope, timing, costs and research requirements for a specific project are agreed separately.</p></div>}
      {landing && section === "cookie-policy" && <div className="story"><p>The public pages and brief builder work without an account. A hosting provider may process technical request data to serve the site and prevent abuse.</p></div>}
    </section>
    {!section.endsWith("policy") && section !== "terms-and-conditions" && <CallToAction service={service?.slug} />}
  </>;
}
