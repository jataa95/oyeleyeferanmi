import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { works, getWork, neighbours, displayTitle } from "@/content/works";
import { site, enquiryHref } from "@/content/site";

export function generateStaticParams() {
  return works.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: PageProps<"/works/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const w = getWork(slug);
  if (!w) return {};
  const title = displayTitle(w);
  const description = `${title} (${w.year}), ${w.medium.toLowerCase()}, ${w.size}. ${w.line}`;
  return {
    title,
    description,
    alternates: { canonical: `/works/${w.slug}` },
    openGraph: {
      title: `${title} · ${site.name}`,
      description,
      images: [{ url: w.image.src, width: w.image.width, height: w.image.height, alt: title }],
    },
  };
}

export default async function WorkPage({ params }: PageProps<"/works/[slug]">) {
  const { slug } = await params;
  const w = getWork(slug);
  if (!w) notFound();
  const { prev, next } = neighbours(w.slug);
  const title = displayTitle(w);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VisualArtwork",
    name: title,
    artform: "Painting",
    artMedium: "Acrylic",
    artworkSurface: "Canvas",
    dateCreated: String(w.year),
    image: new URL(w.image.src, site.url).toString(),
    description: w.statement.join(" "),
    creator: { "@type": "Person", name: site.fullName },
  };

  return (
    <main id="main" className="work" style={{ "--tone": w.tone } as React.CSSProperties}>
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/#collection">← The collection</Link>
          <span>
            {works.indexOf(w) + 1} / {works.length}
          </span>
        </nav>
        <div className="work__grid">
          <figure className="work__figure">
            <Image src={w.image} alt={`${title} by ${site.name}`} sizes="(max-width: 900px) 100vw, 56vw" placeholder="blur" priority quality={85} />
          </figure>
          <article className="work__text">
            {w.series && <p className="eyebrow">From the series · {w.series}</p>}
            <h1 className="work__title">{w.title}</h1>
            <p className="work__line">{w.line}</p>
            <dl className="facts facts--tight">
              <div>
                <dt>Year</dt>
                <dd>{w.year}</dd>
              </div>
              <div>
                <dt>Medium</dt>
                <dd>{w.medium}</dd>
              </div>
              <div>
                <dt>Size</dt>
                <dd>{w.size}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>
                  <span className={`status ${w.available ? "is-available" : ""}`}>{w.available ? "Available" : "On request"}</span>
                </dd>
              </div>
              <div>
                <dt>Threads</dt>
                <dd>{w.threads.join(" · ")}</dd>
              </div>
            </dl>
            <a className="btn" href={enquiryHref(`${title} (${w.size})`)}>
              Enquire about this work
            </a>
            <div className="work__statement">
              <p className="eyebrow">In the artist’s words</p>
              {w.statement.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </article>
        </div>

        <nav className="pager" aria-label="More works">
          {[
            { w: prev, label: "Previous" },
            { w: next, label: "Next" },
          ].map(({ w: n, label }) => (
            <Link key={label} href={`/works/${n.slug}`} className={`pager__item pager__item--${label.toLowerCase()}`}>
              <Image src={n.image} alt="" sizes="120px" placeholder="blur" />
              <span>
                <small>{label}</small>
                {displayTitle(n)}
              </span>
            </Link>
          ))}
        </nav>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}
