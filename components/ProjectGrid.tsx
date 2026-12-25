"use client";
import { useState } from "react";
import type { Project } from "@/lib/data";

const filters = ["All", "Deep learning", "Data and software"] as const;

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  const [f, setF] = useState<(typeof filters)[number]>("All");
  const shown = projects.filter((p) => f === "All" || p.group === f);

  return (
    <div>
      <div className="chips" role="group" aria-label="Filter projects">
        {filters.map((x) => (
          <button key={x} type="button" className={`chip ${f === x ? "on" : ""}`} aria-pressed={f === x} onClick={() => setF(x)}>
            {x}
          </button>
        ))}
      </div>
      <div className="cards two">
        {shown.map((p) => (
          <article key={p.title} className="card lift">
            <p className="eyebrow small">{p.tag}</p>
            <h4>{p.title}</h4>
            <p>{p.text}</p>
            <ul className="tags">{p.stack.map((t) => <li key={t}>{t}</li>)}</ul>
            <details className="more">
              <summary>More details</summary>
              <ul>{p.details.map((d) => <li key={d}>{d}</li>)}</ul>
            </details>
            <div className="links">
              {p.link && <a className="link" href={p.link} target="_blank" rel="noopener noreferrer">View code</a>}
              {p.demo && <a className="link" href={p.demo} target="_blank" rel="noopener noreferrer">Live demo</a>}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
