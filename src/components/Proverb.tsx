import Image from "next/image";
import Link from "next/link";
import { getWork } from "@/content/works";
import { Reveal } from "./Reveal";

const work = getWork("expectation")!;

export function Proverb() {
  return (
    <section className="proverb" aria-labelledby="proverb-title">
      <div className="wrap proverb__grid">
        <div className="proverb__text">
          <p className="eyebrow eyebrow--light">Featured story · {work.title}</p>
          <Reveal>
            <p className="proverb__yoruba" lang="yo">“Se bí o ti mo.”</p>
            <p className="proverb__gloss">Cut your cloth according to your size.</p>
          </Reveal>
          <Reveal delay={120}>
            <h2 id="proverb-title" className="proverb__answer">
              The painting is the reply: <em>we want more, deserve more, and are worth more.</em>
            </h2>
          </Reveal>
          <Reveal delay={200} className="proverb__body">
            <p>
              <i>Expectation (1)</i> grows out of the advice given to children of modest Yoruba homes: follow the lowly pattern
              of your family and don’t reach past it. Feranmi accepts the fate and refuses it in the same breath, with a figure in
              orange gloves, chin in hand, waiting with intent.
            </p>
            <p className="proverb__yoruba proverb__yoruba--small" lang="yo">
              “Eni tá ro pèé kòle pa àgó, ó wá kólé alárinrin.”
            </p>
            <p className="proverb__gloss">The one we thought couldn’t build an ordinary hut has now built a mansion.</p>
            <Link className="link-arrow link-arrow--light" href={`/works/${work.slug}`}>
              Read the full statement <span aria-hidden>→</span>
            </Link>
          </Reveal>
        </div>
        <Reveal className="proverb__art">
          <Image src={work.image} alt={`${work.title}, ${work.size}`} sizes="(max-width: 900px) 90vw, 42vw" placeholder="blur" />
          <p>
            {work.title} · {work.medium} · {work.size} · {work.year}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
