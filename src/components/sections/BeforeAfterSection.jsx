import SectionShell from "../common/SectionShell";

export default function BeforeAfterSection({ content }) {
  return (
    <SectionShell eyebrow={content.eyebrow} title={content.title} description={content.description} align="center">
      <div className="grid-3">
        {content.items.map((item) => (
          <article key={item.title} className="card" style={{ padding: 24 }}>
            <div className="before-after-frame">
              <div className="before-after-frame__split">
                <div className="before-after-frame__panel">
                  <p className="eyebrow" style={{ marginBottom: 8 }}>Before</p>
                </div>
                <div className="before-after-frame__panel">
                  <p className="eyebrow" style={{ marginBottom: 8 }}>After</p>
                </div>
              </div>
              <div className="text-center" style={{ padding: 20 }}>
                <p className="body-sm" style={{ color: "var(--color-black)" }}>{item.title}</p>
                <p className="body-sm" style={{ marginTop: 8 }}>{item.label}</p>
              </div>
            </div>
            <p className="body-sm">{item.note}</p>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
