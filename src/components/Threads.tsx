import Image from "next/image";
import Link from "next/link";
import { getWork } from "@/content/works";
import { Reveal } from "./Reveal";

const items = [
  {
    word: "Time",
    quote: "Though our hands are tied now, nevertheless, we still have expectations.",
    body: "Proverbs, tribes and regalia: what is handed down, and what we hope to hand on.",
    work: getWork("expectation")!,
  },
  {
    word: "Love",
    quote: "What binds us together isn’t just blood. Love binds us, Nature binds us, Time binds us together.",
    body: "Sisters, families and the bond that holds across thousands of miles.",
    work: getWork("bond")!,
  },
  {
    word: "Nature",
    quote: "Embrace your moment of the dry season. Enjoy your moment of rainy days. The night shall surely turn to day.",
    body: "Flowers and monarchs as companions to the figure, and adaptation as a way to live.",
    work: getWork("embrace-nature-jade")!,
  },
];

export function Threads() {
  return (
    <section id="threads" className="threads section" aria-labelledby="threads-title">
      <div className="wrap">
        <header className="section__head">
          <p className="eyebrow">Three threads</p>
          <h2 id="threads-title" className="h2">
            Every canvas pulls on one of three threads.
          </h2>
        </header>

        <ol className="threads__list">
          {items.map((t, i) => (
            <Reveal as="li" key={t.word} className="thread" delay={i * 80}>
              <span className="thread__num">0{i + 1}</span>
              <h3 className="thread__word">{t.word}</h3>
              <div className="thread__text">
                <blockquote>“{t.quote}”</blockquote>
                <p>{t.body}</p>
              </div>
              <Link href={`/works/${t.work.slug}`} className="thread__art" style={{ "--tone": t.work.tone } as React.CSSProperties}>
                <Image src={t.work.image} alt={t.work.title} sizes="(max-width: 900px) 40vw, 16vw" placeholder="blur" />
                <span>{t.work.title} →</span>
              </Link>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
