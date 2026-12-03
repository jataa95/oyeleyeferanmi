import Link from "next/link";
import { works, displayTitle } from "@/content/works";
import { site, enquiryHref } from "@/content/site";

export function Collect() {
  return (
    <section id="collect" className="collect section" aria-labelledby="collect-title">
      <div className="wrap">
        <header className="section__head section__head--split">
          <div>
            <p className="eyebrow eyebrow--light">Collect</p>
            <h2 id="collect-title" className="h2">
              Bring a canvas <em>home.</em>
            </h2>
          </div>
          <p className="collect__intro">
            Originals are one of a kind. Write for prices, availability and shipping. Each enquiry goes straight to the artist.
          </p>
        </header>

        <ul className="checklist">
          {works.map((w, i) => (
            <li key={w.slug}>
              <span className="checklist__n">{String(i + 1).padStart(2, "0")}</span>
              <Link href={`/works/${w.slug}`} className="checklist__title">
                {displayTitle(w)}
              </Link>
              <span className="checklist__size">{w.size}</span>
              <span className="checklist__year">{w.year}</span>
              <span className={`status ${w.available ? "is-available" : ""}`}>{w.available ? "Available" : "On request"}</span>
              <a className="checklist__cta" href={enquiryHref(`${displayTitle(w)} (${w.size})`)}>
                Enquire →
              </a>
            </li>
          ))}
        </ul>

        <div className="collect__contact">
          <a className="collect__email" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <a className="btn btn--light" href={site.instagram} target="_blank" rel="noreferrer">
            Follow @{site.handle} ↗
          </a>
        </div>
      </div>
    </section>
  );
}
