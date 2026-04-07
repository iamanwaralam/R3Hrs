import SectionShell from "../common/SectionShell";

export default function TestimonialsSection({ items }) {
  return (
    <SectionShell eyebrow="Authority Signals" title="Professional and consumer language stays aligned." align="center">
      <div className="grid-3">
        {items.map((item) => (
          <article key={item.name} className="card" style={{ padding: 28 }}>
            <p className="body-md">“{item.quote}”</p>
            <div style={{ marginTop: 24 }}>
              <p style={{ margin: 0, color: "var(--color-black)", fontWeight: 600 }}>{item.name}</p>
              <p className="body-sm">{item.title}</p>
              <p className="eyebrow" style={{ marginTop: 14, marginBottom: 0 }}>{item.outcome} · {item.timeframe}</p>
            </div>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
