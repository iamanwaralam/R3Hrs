import SectionShell from "../common/SectionShell";

export default function BreakthroughSection({ content }) {
  return (
    <SectionShell eyebrow={content.eyebrow} title={content.title} description={content.summary}>
      <div className="grid-3">
        {content.pillars.map((item) => (
          <div key={item} className="card" style={{ padding: 28, background: "#F7F7F5" }}>
            <p className="body-md" style={{ color: "var(--color-black)" }}>{item}</p>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
