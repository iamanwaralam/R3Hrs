import SectionShell from "../common/SectionShell";

export default function CredibilitySection({ content }) {
  return (
    <SectionShell eyebrow={content.eyebrow} title={content.title} align="center">
      <div className="grid-3">
        {content.cards.map((card) => (
          <article key={card.title} className="card" style={{ padding: 28 }}>
            <p className="eyebrow" style={{ marginBottom: 10 }}>{card.title}</p>
            <p className="headline" style={{ fontSize: 42 }}>{card.stat}</p>
            <p className="body-sm" style={{ marginTop: 12 }}>{card.detail}</p>
            {card.support ? <p className="body-sm" style={{ marginTop: 10, color: "var(--color-muted)" }}>{card.support}</p> : null}
            {card.source ? <p className="eyebrow" style={{ marginTop: 18, marginBottom: 0 }}>{card.source}</p> : null}
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
