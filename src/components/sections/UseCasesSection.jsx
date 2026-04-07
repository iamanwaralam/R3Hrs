import SectionShell from "../common/SectionShell";

export default function UseCasesSection({ content }) {
  return (
    <SectionShell eyebrow={content.eyebrow} title={content.title} tone="subtle" align="center">
      <div className="grid-3">
        {content.cards.map((card) => (
          <div key={card.title} className="card" style={{ padding: 28 }}>
            <h3 className="headline" style={{ fontSize: 30 }}>{card.title}</h3>
            <p className="body-sm" style={{ marginTop: 16 }}>{card.body}</p>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
