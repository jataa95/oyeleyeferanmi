import Link from "next/link";
import { site, nav } from "@/content/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="band" aria-hidden />
      <div className="wrap footer__inner">
        <p className="footer__name">
          Oyeleye <em>Feranmi</em>
        </p>
        <div className="footer__cols">
          <p className="footer__motto">
            {site.tagline}
            <br />
            {site.themes}.
          </p>
          <nav aria-label="Footer">
            {nav.map((n) => (
              <Link key={n.href} href={n.href}>
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="footer__contact">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={site.instagram} target="_blank" rel="noreferrer">
              @{site.handle} ↗
            </a>
          </div>
        </div>
        <p className="footer__legal">
          © {new Date().getFullYear()} {site.fullName}. All artworks and images are the property of the artist.
        </p>
      </div>
    </footer>
  );
}
