import Image from "next/image";
import studio from "@/assets/studio-endowed.jpg";
import { site } from "@/content/site";
import { Reveal } from "./Reveal";

const facts = [
  ["Name", site.fullName],
  ["Signs as", "Oyeleye Feranmi"],
  ["Based in", "Nigeria"],
  ["Medium", "Acrylic on canvas"],
  ["Scale", "24 × 30 in to 48 × 48 in"],
  ["Themes", site.themes],
];

export function Studio() {
  return (
    <section id="studio" className="studio section" aria-labelledby="studio-title">
      <div className="wrap studio__grid">
        <Reveal className="studio__photo">
          <Image src={studio} alt="Endowed, finished and resting on a paint-spattered stand in the studio" sizes="(max-width: 900px) 90vw, 40vw" placeholder="blur" />
          <p>In the studio: Endowed, 2025, fresh off the easel.</p>
        </Reveal>
        <div className="studio__text">
          <p className="eyebrow">The studio</p>
          <h2 id="studio-title" className="h2">
            A son of the soil, <em>painting what the soil remembers.</em>
          </h2>
          <Reveal className="prose">
            <p>
              {site.fullName}, who signs his canvases <i>Oyeleye Feranmi</i>, is a Nigerian painter who sums up his practice in
              five words: abstract to realism; Time, Love and Nature.
            </p>
            <p>
              He grew up, in his own words, “as the son of the soil” in a traditional Yoruba society, and much of the work answers
              back to it: to the proverbs that told children of modest homes to cut their cloth to their size, and to the women,
              families and traditions that carry beauty through every season.
            </p>
            <p>
              The figures are built from fragments, dressed in triangle-patterned cloth and crowned with flowers, so that each
              canvas reads as part of one long conversation.
            </p>
          </Reveal>
          <dl className="facts">
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
