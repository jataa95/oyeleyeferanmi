import { exhibitions } from "@/content/site";
import { Reveal } from "./Reveal";

export function Exhibitions() {
  const ex = exhibitions[0];
  return (
    <section id="exhibitions" className="exhibitions section" aria-labelledby="ex-title">
      <div className="wrap ex__grid">
        <Reveal className="ex__media">
          <video src="/media/exhibit-minneapolis.mp4" poster="/media/exhibit-poster.jpg" autoPlay muted loop playsInline preload="metadata" aria-label="Season of Joy printed on the cover of a worship bulletin in Minneapolis" />
          <span className="ex__stamp">On the cover</span>
        </Reveal>
        <div className="ex__text">
          <p className="eyebrow">On the wall</p>
          <h2 id="ex-title" className="h2">
            From the studio in Nigeria <em>to a wall in Minneapolis.</em>
          </h2>
          <Reveal className="ex__card">
            <dl>
              <div>
                <dt>Exhibition</dt>
                <dd>“{ex.title}”</dd>
              </div>
              <div>
                <dt>Venue</dt>
                <dd>
                  {ex.venue}, {ex.city}
                </dd>
              </div>
              <div>
                <dt>Work shown</dt>
                <dd>
                  {ex.work} <span className="muted">· {ex.details}</span>
                </dd>
              </div>
              <div>
                <dt>Date</dt>
                <dd>{ex.date}</dd>
              </div>
            </dl>
            <p>{ex.note}</p>
            <ul className="ex__credits">
              {ex.credits.map((c) => (
                <li key={c.name}>
                  <span>{c.label}</span>
                  <a href={c.href} target="_blank" rel="noreferrer">
                    {c.name} ↗
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
