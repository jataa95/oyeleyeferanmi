"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { works, threads, displayTitle, type Thread } from "@/content/works";

type Filter = "All" | Thread;

export function Collection() {
  const [filter, setFilter] = useState<Filter>("All");
  const shown = works.filter((w) => filter === "All" || w.threads.includes(filter));

  return (
    <section id="collection" className="collection section" aria-labelledby="collection-title">
      <div className="wrap">
        <header className="section__head section__head--split">
          <div>
            <p className="eyebrow">The collection · {works.length} works</p>
            <h2 id="collection-title" className="h2">
              Hung for you, <em>one wall at a time.</em>
            </h2>
          </div>
          <div className="filters" role="group" aria-label="Filter by thread">
            {(["All", ...threads] as Filter[]).map((f) => (
              <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>
                {f}
                <sup>{f === "All" ? works.length : works.filter((w) => w.threads.includes(f)).length}</sup>
              </button>
            ))}
          </div>
        </header>

        <ul className="masonry">
          {shown.map((w) => (
            <li key={w.slug} className="card" style={{ "--tone": w.tone } as React.CSSProperties}>
              <Link href={`/works/${w.slug}`}>
                <div className="card__img">
                  <Image src={w.image} alt={`${displayTitle(w)} by Oyeleye Feranmi`} sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw" placeholder="blur" />
                </div>
                <div className="card__meta">
                  <h3>{displayTitle(w)}</h3>
                  <span className={`status ${w.available ? "is-available" : ""}`}>{w.available ? "Available" : "Enquire"}</span>
                </div>
                <p className="card__sub">
                  {w.medium} · {w.size} · {w.year}
                </p>
                <p className="card__line">{w.line}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
