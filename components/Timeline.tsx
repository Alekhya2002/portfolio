"use client";
import { useState } from "react";
import type { Role } from "@/lib/data";

const filters = ["All", "Industry", "Research", "Development"] as const;

export default function Timeline({ roles, children }: { roles: Role[]; children?: React.ReactNode }) {
  const [f, setF] = useState<(typeof filters)[number]>("All");
  const shown = roles.filter((r) => f === "All" || r.category === f);

  return (
    <div>
      <div className="chips" role="group" aria-label="Filter experience">
        {filters.map((x) => (
          <button key={x} type="button" className={`chip ${f === x ? "on" : ""}`} aria-pressed={f === x} onClick={() => setF(x)}>
            {x}
          </button>
        ))}
      </div>
      <ol className="timeline">
        {shown.map((r) => {
          const isLead = r.title === "Analyst" && r.org.startsWith("Institutional");
          return (
            <li key={`${r.org}-${r.title}`} className="tl-item">
              <span className="tl-dot" aria-hidden="true" />
              <div className="tl-card">
                <div className="tl-head">
                  <div>
                    <h3>{r.title}</h3>
                    <p className="tl-org">{r.org}<span className="muted">, {r.place}</span></p>
                  </div>
                  <div className="tl-meta">
                    <span className="tl-dates">{r.dates}</span>
                    <span className={`pill ${r.category.toLowerCase()}`}>{r.category}</span>
                  </div>
                </div>
                <ul className="tl-bullets">
                  {r.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
                {isLead && children}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
