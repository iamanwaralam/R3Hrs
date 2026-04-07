import SectionShell from "../common/SectionShell";

export default function FaqSection({ content, items }) {
  return (
    <SectionShell eyebrow={content.eyebrow} title={content.title} tone="subtle">
      <div className="grid-2">
        {items.map((item) => (
          <details key={item.question} className="card" style={{ padding: 28 }}>
            <summary aria-label={item.question}>
              <span className="headline" style={{ fontSize: 28, display: "block" }}>{item.question}</span>
            </summary>
            <div>
              <p className="body-sm" style={{ marginTop: 16 }}>{item.answer}</p>
            </div>
          </details>
        ))}
      </div>
    </SectionShell>
  );
}
