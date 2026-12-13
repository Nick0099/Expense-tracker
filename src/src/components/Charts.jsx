const COLORS = ["#1f5f46", "#c2410c", "#1d4ed8", "#a16207", "#7e22ce", "#be123c", "#0f766e", "#475569"];

export function DonutChart({ data, label }) {
  const total = data.reduce((s, d) => s + d.value, 0);
  if (!total) return <p className="muted">No expenses yet. Add one to see this chart.</p>;

  const r = 40;
  const circ = 2 * Math.PI * r;
  let offset = 0;

  return (
    <div className="donut">
      <svg viewBox="0 0 100 100" role="img" aria-label={label}>
        {data.map((d, i) => {
          const len = (d.value / total) * circ;
          const slice = (
            <circle
              key={d.label}
              cx="50" cy="50" r={r}
              fill="none"
              stroke={COLORS[i % COLORS.length]}
              strokeWidth="18"
              strokeDasharray={`${len} ${circ - len}`}
              strokeDashoffset={-offset}
              transform="rotate(-90 50 50)"
            />
          );
          offset += len;
          return slice;
        })}
      </svg>
      <ul className="legend">
        {data.map((d, i) => (
          <li key={d.label}>
            <span className="swatch" style={{ background: COLORS[i % COLORS.length] }} />
            {d.label} <strong>{Math.round((d.value / total) * 100)}%</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function BarChart({ data, label }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className="bars" role="img" aria-label={label}>
      {data.map((d) => (
        <div className="bar-col" key={d.label}>
          <span className="bar-value">{Math.round(d.value)}</span>
          <div className="bar-track">
            <div className="bar" style={{ height: `${(d.value / max) * 100}%` }} />
          </div>
          <span className="bar-label">{d.label}</span>
        </div>
      ))}
    </div>
  );
}
