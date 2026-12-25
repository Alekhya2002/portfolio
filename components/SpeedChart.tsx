"use client";
import { useEffect, useRef, useState } from "react";
import { speedup } from "@/lib/data";

export default function SpeedChart() {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) { setShown(true); return; }
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); obs.disconnect(); } }, { threshold: 0.35 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <figure ref={ref} className={`chart ${shown ? "shown" : ""}`} aria-label={`${speedup.title}: before and after`}>
      <figcaption>
        <strong>{speedup.title}</strong>
        <span>{speedup.note}</span>
      </figcaption>
      <div className="legend">
        <span><i className="sw before" /> Before</span>
        <span><i className="sw after" /> After</span>
      </div>
      {speedup.rows.map((r) => (
        <div className="chart-row" key={r.label}>
          <div className="chart-label">{r.label}</div>
          <div className="bars">
            <div className="bar before" style={{ width: shown ? "100%" : "0%" }}><span>{r.beforeLabel}</span></div>
            <div className="bar after" style={{ width: shown ? `${Math.max((r.after / r.before) * 100, 4)}%` : "0%" }}>
              <span className="after-text">{r.afterLabel}</span>
            </div>
          </div>
        </div>
      ))}
    </figure>
  );
}
