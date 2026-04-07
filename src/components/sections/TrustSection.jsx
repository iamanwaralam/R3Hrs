import SectionShell from "../common/SectionShell";

export default function TrustSection({ content }) {
  return (
    <SectionShell eyebrow={content.eyebrow} title={content.title} description={content.intro} tone="subtle">
      <div className="grid-3" style={{ marginBottom: 28 }}>
        {content.pillars.map((pillar) => (
          <article key={pillar.title} className="card" style={{ padding: 28 }}>
            <p className="eyebrow" style={{ marginBottom: 10 }}>{pillar.title}</p>
            <p className="body-sm">{pillar.body}</p>
          </article>
        ))}
      </div>
      <div className="card" style={{ overflow: "hidden" }}>
        <table className="comparison-table">
          <thead>
            <tr>
              <th>Dimension</th>
              <th>R3</th>
              <th>Typical Cosmetic Serum</th>
            </tr>
          </thead>
          <tbody>
            {content.comparison.map((row) => (
              <tr key={row[0]}>
                <td>{row[0]}</td>
                <td>{row[1]}</td>
                <td>{row[2]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SectionShell>
  );
}
