import Image from "next/image";
import Link from "next/link";
import { Check, Globe2, UsersRound, ShieldCheck } from "lucide-react";
import { CallToAction } from "./call-to-action";
import { Reveal, MovingPhoto } from "./motion";
import { ServiceExplorer } from "./service-explorer";
import { articles } from "./content";

export const metadata = { alternates: { canonical: "/" } };
const articlePhotos = ["collaboration", "interview", "analytics"];

export default function Home() {
  return <>
    <section className="new-hero">
      <div className="wrap new-hero-grid">
        <Reveal className="new-hero-copy">
          <p className="eyebrow">PEOPLE. PERSPECTIVE. POSSIBILITY.</p>
          <h1>Understand<br />people.<br /><em>Move forward.</em></h1>
          <p className="hero-lead">Market research that brings your next decision into focus.</p>
          <p className="hero-detail">Connect with consumer, B2B and healthcare audiences. Discover what matters, with research built around your business.</p>
          <div className="actions"><Link href="/contact" className="button primary">Start Your Research</Link><Link href="#services" className="button light-outline">Explore Our Services</Link></div>
        </Reveal>
        <div className="hero-collage">
          <span className="collage-panel" aria-hidden="true" />
          <MovingPhoto src="/images/technology.webp" alt="Bright modern workplace with shared spaces" className="collage-main" priority />
          <Reveal className="collage-inset" delay={0.2}><MovingPhoto src="/images/collaboration.webp" alt="A diverse team collaborating and sharing ideas" priority /></Reveal>
          <span className="collage-circle" aria-hidden="true" />
          <p className="collage-label">A world of perspectives.<br /><strong>A clearer way ahead.</strong></p>
        </div>
      </div>
    </section>
    <section className="section wrap solutions-section">
      <Reveal className="center-heading"><p className="eyebrow">RESEARCH THAT FITS</p><h2>Your question.<br />The right approach.</h2><p>Support for the full journey, or the specialist expertise your team needs.</p></Reveal>
      <div className="solution-grid">
        <Reveal><Link href="/contact" className="solution-card"><div className="solution-image"><Image src="/images/research.webp" alt="Researchers planning a project together" fill sizes="(max-width: 700px) 100vw, 50vw" /></div><div className="solution-body"><span className="eyebrow">FULL-SERVICE RESEARCH</span><h3>From question to clarity.</h3><p>Bring us your business challenge. We help shape the study, reach your audience and explain the findings.</p><span className="text-link">Work With Our Team</span></div></Link></Reveal>
        <Reveal delay={0.12}><Link href="/services/panel-research" className="solution-card"><div className="solution-image"><Image src="/images/interview.webp" alt="Professionals exchanging perspectives during an interview" fill sizes="(max-width: 700px) 100vw, 50vw" /></div><div className="solution-body"><span className="eyebrow">SPECIALIST FIELDWORK</span><h3>The people behind your data.</h3><p>Strengthen your study with targeted recruitment, online surveys, telephone interviewing and quality review.</p><span className="text-link">Find Your Audience</span></div></Link></Reveal>
      </div>
    </section>
    <section className="difference-section">
      <div className="wrap difference-grid">
        <Reveal className="difference-visual"><MovingPhoto src="/images/research-team.webp" alt="Colleagues exchanging ideas around a meeting table" /><span className="photo-accent" aria-hidden="true" /></Reveal>
        <Reveal className="difference-copy"><p className="eyebrow">THE VMH GROUP PERSPECTIVE</p><h2>Behind every answer,<br /><em>there’s a person.</em></h2><p>Good research starts by listening. We combine human understanding with structured fieldwork and analysis, so your decisions reflect the people who matter to your business.</p><div className="value-list"><div><UsersRound /><span><strong>The right voices</strong>Recruitment that reflects your audience.</span></div><div><ShieldCheck /><span><strong>Care at every stage</strong>Screening and review throughout fieldwork.</span></div><div><Globe2 /><span><strong>Perspective across markets</strong>Methods adapted to your research context.</span></div></div><Link href="/about" className="text-link">Get to Know VMH Group</Link></Reveal>
      </div>
    </section>
    <section id="services" className="section wrap">
      <Reveal className="section-heading"><div><p className="eyebrow">OUR RESEARCH SERVICES</p><h2>More ways to understand.</h2></div><p>Explore eight complementary services, from the first conversation to the final interpretation.</p></Reveal>
      <Reveal><ServiceExplorer /></Reveal>
    </section>
    <section className="audience-section section">
      <div className="wrap"><Reveal className="section-heading"><div><p className="eyebrow">AUDIENCES &amp; INDUSTRIES</p><h2>Different worlds.<br /><em>Deeper understanding.</em></h2></div><Link href="/industries" className="text-link">Explore Our Industries</Link></Reveal>
        <div className="audience-grid">{[{ name: "Consumer & retail", image: "consumer", text: "Understand choices, habits and customer experiences." }, { name: "Business-to-business", image: "collaboration", text: "Hear from the decision-makers behind the business." }, { name: "Healthcare & life sciences", image: "healthcare", text: "Learn from patients and healthcare professionals." }].map(({ name, image, text }, i) => <Reveal delay={i * 0.1} key={name}><Link href="/industries" className="audience-card"><div className="audience-image"><Image src={`/images/${image}.webp`} alt={name} fill sizes="(max-width: 700px) 100vw, 33vw" /></div><h3>{name}</h3><p>{text}</p></Link></Reveal>)}</div>
      </div>
    </section>
    <section className="section wrap quality-story"><Reveal><MovingPhoto src="/images/analytics.webp" alt="Research data visualised on a laptop" /></Reveal><Reveal className="quality-copy"><p className="eyebrow">FROM EVIDENCE TO ACTION</p><h2>Clarity at every step.</h2><p>Know how your research is progressing and what the findings mean for the decision ahead.</p><ul>{["A brief grounded in your business question", "A method matched to your audience", "Quality checks built into fieldwork", "Findings with context and clear limitations"].map(text => <li key={text}><Check size={18} />{text}</li>)}</ul><Link href="/methodology" className="button primary">Discover Our Methodology</Link></Reveal></section>
    <section className="insights-section section"><div className="wrap"><Reveal className="section-heading"><div><p className="eyebrow">IDEAS &amp; PERSPECTIVES</p><h2>From the research desk.</h2></div><Link className="text-link" href="/insights">View All Insights</Link></Reveal><div className="article-grid">{articles.slice(0, 3).map(({ slug, name, category, text }, i) => <Reveal key={slug} delay={i * 0.1}><Link className="visual-article" href={`/insights/${slug}`}><div className="article-image"><Image src={`/images/${articlePhotos[i]}.webp`} alt={name} fill sizes="(max-width: 700px) 100vw, 33vw" /></div><div className="article-body"><span>{category}</span><h3>{name}</h3><p>{text}</p><span className="text-link">Read Insight</span></div></Link></Reveal>)}</div></div></section>
    <Reveal><CallToAction /></Reveal>
  </>;
}
