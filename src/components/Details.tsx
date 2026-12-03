import Image from "next/image";
import { getWork } from "@/content/works";
import { Reveal } from "./Reveal";

const details = [
  {
    title: "Skin, pieced together",
    text: "Faces and shoulders are laid in as fragments, like mosaic or dry earth, each shard shaded on its own and then held together into one likeness.",
    work: getWork("ecstasy")!,
    focus: "38% 48%",
    zoom: 2.6,
  },
  {
    title: "Cloth in triangles",
    text: "Wrappers, scarves and ruffs fold into half-square triangles: a bright, hard-edged pattern that still drapes and catches light like fabric.",
    work: getWork("splendor")!,
    focus: "55% 82%",
    zoom: 2.4,
  },
  {
    title: "Monarchs & blooms",
    text: "Sunflowers, roses and gerberas crown the figures, and a monarch butterfly almost always finds its way onto the canvas.",
    work: getWork("season-of-joy-2")!,
    focus: "87% 55%",
    zoom: 3,
  },
];

export function Details() {
  return (
    <section className="details section" aria-labelledby="details-title">
      <div className="wrap">
        <header className="section__head">
          <p className="eyebrow">In the details</p>
          <h2 id="details-title" className="h2">
            Step closer. <em>The language repeats</em> from canvas to canvas.
          </h2>
        </header>
        <div className="details__grid">
          {details.map((d, i) => (
            <Reveal key={d.title} className="detail" delay={i * 90}>
              <div className="detail__lens" style={{ "--focus": d.focus, "--zoom": d.zoom } as React.CSSProperties}>
                <Image src={d.work.image} alt={`Detail of ${d.work.title}`} fill sizes="(max-width: 900px) 90vw, 30vw" quality={85} />
                <span className="detail__tag">from {d.work.title}</span>
              </div>
              <h3>{d.title}</h3>
              <p>{d.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
