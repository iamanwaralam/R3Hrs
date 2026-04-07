import SectionShell from "../common/SectionShell";

export default function TimelineSection({ content }) {
  return (
    <SectionShell eyebrow={content.eyebrow} title={content.title} align="center">
      <div className="timeline-grid">
        {content.steps.map((step, index) => (
          <div key={step.title} className="timeline-step">
            <div className="timeline-step__marker">{String(index + 1).padStart(2, "0")}</div>
            <p className="eyebrow" style={{ marginBottom: 8 }}>{step.title}</p>
            <p className="body-sm" style={{ color: "var(--color-black)" }}>{step.description}</p>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
