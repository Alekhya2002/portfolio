import { speedup } from "@/lib/data";

export default function SpeedChart() {
  return (
    <figure className="chart" aria-label={`${speedup.title}: before and after`}>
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
            <div className="bar before" style={{ width: "100%" }}><span>{r.beforeLabel}</span></div>
            <div className="bar after" style={{ width: `${Math.max((r.after / r.before) * 100, 4)}%` }}>
              <span className="after-text">{r.afterLabel}</span>
            </div>
          </div>
        </div>
      ))}
    </figure>
  );
}
