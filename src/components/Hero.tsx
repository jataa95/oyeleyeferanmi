import Image from "next/image";
import Link from "next/link";
import { getWork, works, displayTitle } from "@/content/works";
import { site } from "@/content/site";

const wall = ["season-of-joy-2", "black-tribe", "bond"].map((s) => getWork(s)!);

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="eyebrow">
            <span className="dot" /> Painter · Nigeria · Acrylic on canvas
          </p>
          <h1 id="hero-title" className="hero__title">
            Abstract <em>to</em>
            <br /> realism<span className="accent">.</span>
          </h1>
          <p className="hero__lede">
            Portraits of <b>Time</b>, <b>Love</b> and <b>Nature</b> by {site.fullName}: faces pieced together like mosaic, cloth
            folded into triangles, and flowers that refuse to stop blooming.
          </p>
          <div className="hero__ctas">
            <Link className="btn" href="/#collection">
              View the collection
            </Link>
            <Link className="link-arrow" href="/#collect">
              Collect a work <span aria-hidden>→</span>
            </Link>
          </div>
        </div>

        <div className="salon" aria-label="Three paintings, hung salon-style">
          {wall.map((w, i) => (
            <Link key={w.slug} href={`/works/${w.slug}`} className={`salon__frame salon__frame--${i + 1}`}>
              <span className="salon__wire" aria-hidden />
              <Image
                src={w.image}
                alt={`${displayTitle(w)}, ${w.medium.toLowerCase()}, ${w.size}`}
                sizes="(max-width: 900px) 45vw, 22vw"
                placeholder="blur"
                priority
              />
              <span className="salon__label">
                {displayTitle(w)} <span>{w.year}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>

      <div className="ticker" aria-hidden>
        <div className="ticker__track">
          {[0, 1].map((k) => (
            <span key={k}>
              {works.map((w) => (
                <span key={w.slug + k}>
                  {displayTitle(w)} <i>✦</i>{" "}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
