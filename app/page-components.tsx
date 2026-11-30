import Image from "next/image";
import Link from "next/link";
import { Reveal, MovingPhoto } from "./motion";

export function PageHero({
  title,
  text,
  image,
  category,
  parent,
}: {
  title: string;
  text: string;
  image: string;
  category: string;
  parent?: { href: string; name: string };
}) {
  return (
    <section className="page-hero">
      <div className="wrap page-hero-grid">
        <Reveal className="page-hero-copy">
          <p className="breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            {parent ? (
              <Link href={parent.href}>{parent.name}</Link>
            ) : (
              <span>{category}</span>
            )}
          </p>
          <p className="eyebrow">{category}</p>
          <h1>{title}</h1>
          <p className="page-hero-description">{text}</p>
        </Reveal>
        <Reveal className="page-hero-art" delay={0.12}>
          <MovingPhoto
            src={`/images/${image}.webp`}
            alt={category + " research setting"}
            priority
          />
        </Reveal>
      </div>
    </section>
  );
}

export function PhotoCard({
  href,
  image,
  title,
  text,
  category,
  action = "Learn More",
}: {
  href: string;
  image: string;
  title: string;
  text: string;
  category?: string;
  action?: string;
}) {
  return (
    <Link href={href} className="visual-article photo-card">
      <div className="article-image">
        <Image
          src={`/images/${image}.webp`}
          alt={title}
          fill
          sizes="(max-width: 700px) 100vw, 45vw"
        />
      </div>
      <div className="article-body">
        {category && <span>{category}</span>}
        <h3>{title}</h3>
        <p>{text}</p>
        <span className="text-link">{action}</span>
      </div>
    </Link>
  );
}
