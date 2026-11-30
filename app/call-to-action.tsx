import Link from "next/link";

export function CallToAction({ service }: { service?: string }) {
  return <section className="cta"><div className="wrap cta-inner"><div><h2>Let’s talk about your research.</h2><p>Tell us the question you’re trying to answer.</p></div><Link className="button white" href={service ? `/contact?service=${service}` : "/contact"}>Start a Project</Link></div></section>;
}
