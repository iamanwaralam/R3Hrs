import SectionShell from "../common/SectionShell";

export default function ProtocolSection({ content }) {
  return (
    <SectionShell eyebrow={content.eyebrow} title={content.title}>
      <div className="grid-2">
        {content.steps.map((step) => (
          <div key={step.title} className="card" style={{ padding: 28 }}>
            <p className="eyebrow" style={{ marginBottom: 8 }}>{step.title}</p>
            <p className="body-sm">{step.body}</p>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
