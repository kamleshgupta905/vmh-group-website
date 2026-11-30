import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Check, Globe2, Crosshair, ShieldCheck } from "lucide-react";
import { CallToAction } from "./call-to-action";
import { articles, services } from "./content";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return <>
    <section className="hero">
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="eyebrow hero-label"><span /> GLOBAL MARKET RESEARCH</p>
          <h1>Better questions.<br /> <em>Clearer decisions.</em></h1>
          <p className="hero-description">Reach the right audiences, understand what drives them, and turn robust research into your next move.</p>
          <div className="actions"><Link href="/contact" className="button primary">Discuss Your Project</Link><Link href="#services" className="button outline">Explore Services <ArrowDown size={16} /></Link></div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo"><Image src="/images/research-team.webp" alt="Colleagues discussing research around a meeting table" fill priority sizes="(max-width: 850px) 100vw, 52vw" /></div>
          <div className="photo-tag"><Globe2 size={22} /><span>Multi-market fieldwork<strong>Consumer · B2B · Healthcare</strong></span></div>
        </div>
      </div>
    </section>
    <div className="benefits">
      <div className="wrap benefit-grid">
        <div><Globe2 /><span><strong>Multi-market reach</strong><small>Research across regions and languages</small></span></div>
        <div><Crosshair /><span><strong>Targeted audiences</strong><small>Recruitment built around your brief</small></span></div>
        <div><ShieldCheck /><span><strong>Quality-led fieldwork</strong><small>Checks built in from recruitment onward</small></span></div>
      </div>
    </div>
    <section id="services" className="section wrap">
      <div className="section-heading"><div><p className="eyebrow">OUR CAPABILITIES</p><h2>Explore our research services.</h2></div><p>From the first interview to the final analysis, choose the methods and audiences that fit your decision.</p></div>
      <div className="service-grid">
        {services.map(({ slug, name, summary, icon: Icon }) => <Link className="service-card" key={slug} href={`/services/${slug}`}>
          <span className="icon-box"><Icon size={26} strokeWidth={1.8} /></span>
          <h3>{name}</h3><p>{summary}</p><ArrowUpRight size={19} className="card-link" aria-hidden="true" />
        </Link>)}
      </div>
    </section>
    <section className="approach">
      <div className="wrap approach-grid">
        <div><p className="eyebrow">THE VMH GROUP APPROACH</p><h2>Research built around your decision.</h2><p>Whether you are entering a market, assessing a customer journey or testing a new idea, we help you choose the right research method and explain what the findings mean for your next step.</p><Link className="button primary" href="/methodology">See Our Methodology</Link></div>
        <ul>
          <li><Check /><div><h3>Start with the business question</h3><p>Define who needs to be heard and what the evidence must answer.</p></div></li>
          <li><Check /><div><h3>Build quality into fieldwork</h3><p>Use clear screening, actively monitor collection and validate responses.</p></div></li>
          <li><Check /><div><h3>Make the findings usable</h3><p>Explain the implications and the limits of the data in plain language.</p></div></li>
        </ul>
      </div>
    </section>
    <section className="section wrap">
      <div className="section-heading"><div><p className="eyebrow">INSIGHTS</p><h2>From the research desk.</h2></div><Link className="text-link" href="/insights">View All Insights</Link></div>
      <div className="article-grid">{articles.slice(0, 3).map(({ slug, name, category, text }) => <Link className="article-card" key={slug} href={`/insights/${slug}`}><span>{category}</span><h3>{name}</h3><p>{text}</p><ArrowUpRight aria-hidden="true" size={20} /></Link>)}</div>
    </section>
    <CallToAction />
  </>;
}
