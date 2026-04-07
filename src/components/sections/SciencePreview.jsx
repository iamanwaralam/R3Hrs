import SectionShell from "../common/SectionShell";

export default function SciencePreview({ content }) {
  return (
    <SectionShell eyebrow={content.eyebrow} title={content.title} description={content.body} align="center">
      <div className="grid-2" style={{ alignItems: "center" }}>
        <div className="card" style={{ minHeight: 500, position: "relative", background: "#FFFFFF" }}>
          <div style={{ position: "absolute", inset: "10%", borderRadius: "50%", border: "1px solid rgba(15,17,19,0.12)" }} />
          <div style={{ position: "absolute", left: "12%", top: "20%", width: "44%", height: "44%", borderRadius: "50%", border: "1.5px solid rgba(15,17,19,0.24)" }} />
          <div style={{ position: "absolute", right: "12%", top: "20%", width: "44%", height: "44%", borderRadius: "50%", border: "1.5px solid rgba(255,102,0,0.42)" }} />
          <div style={{ position: "absolute", left: "28%", bottom: "12%", width: "44%", height: "44%", borderRadius: "50%", border: "1.5px solid rgba(15,17,19,0.16)" }} />
          <div className="card" style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", width: "196px", height: "196px", borderRadius: "50%", display: "grid", placeItems: "center", textAlign: "center", padding: 24, boxShadow: "var(--shadow-soft)", background: "rgba(255,255,255,0.98)" }}>
            <div>
              <p className="eyebrow" style={{ marginBottom: 8 }}>The R3 Matrix</p>
              <p className="body-sm" style={{ color: "var(--color-black)" }}>Protected synchronization.</p>
            </div>
          </div>
        </div>
        <div className="stack-24" style={{ maxWidth: 460 }}>
          {content.panels.map((panel, index) => (
            <div key={panel.title} style={{ paddingBottom: index < content.panels.length - 1 ? 24 : 0, borderBottom: index < content.panels.length - 1 ? "1px solid rgba(15,17,19,0.08)" : "none" }}>
              <p className="eyebrow" style={{ marginBottom: 10 }}>{panel.title}</p>
              <p className="body-md">{panel.body}</p>
            </div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
