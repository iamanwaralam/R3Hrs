import SectionShell from "../common/SectionShell";

export default function SolutionSection({ content }) {
  return (
    <SectionShell eyebrow={content.eyebrow} title={content.title} description={content.summary} tone="subtle">
      <div className="grid-3">
        {content.highlights.map((item) => (
          <article key={item.title} className="card" style={{ padding: 28 }}>
            <p className="eyebrow" style={{ marginBottom: 12 }}>{item.title}</p>
            {item.label ? <p className="body-sm" style={{ color: "var(--color-muted)", marginBottom: 10 }}>{item.label}</p> : null}
            <p className="body-md" style={{ color: "var(--color-black)" }}>{item.body}</p>
          </article>
        ))}
      </div>
      {content.closing ? (
        <div className="card" style={{ padding: 28, marginTop: 24, maxWidth: 920 }}>
          <p className="body-md" style={{ color: "var(--color-black)" }}>{content.closing}</p>
        </div>
      ) : null}
    </SectionShell>
  );
}
