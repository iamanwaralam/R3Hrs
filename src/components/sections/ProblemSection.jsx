import SectionShell from "../common/SectionShell";

export default function ProblemSection({ content }) {
  return (
    <SectionShell eyebrow={content.eyebrow} title={content.title} description={content.definition}>
      <div className="card" style={{ padding: 32, background: "#F7F7F5" }}>
        <h3 className="headline" style={{ fontSize: 32, marginBottom: 20 }}>Why it matters</h3>
        <ul className="prose-list">
          {content.whyItMatters.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </SectionShell>
  );
}
