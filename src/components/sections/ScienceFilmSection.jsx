import SectionShell from "../common/SectionShell";

export default function ScienceFilmSection({ content }) {
  return (
    <SectionShell
      eyebrow={content.eyebrow}
      title={content.title}
      description={content.description}
    >
      <div className="grid-2" style={{ alignItems: "start" }}>
        <div className="card science-film-stage">
          <div className="science-film-stage__orb" />
          <div className="science-film-stage__band">
            <span>Standard Heat &gt;60°C</span>
            <span>Cold-Process 20–30°C</span>
          </div>
          <div className="science-film-stage__labels">
            <p className="eyebrow">Molecular Synchronization</p>
            <p className="body-md" style={{ color: "var(--color-black)" }}>
              A high-fidelity white-space animation designed to show structure retention,
              signaling precision, and sustained follicle energy without visual noise.
            </p>
          </div>
        </div>

        <div className="stack-24">
          {content.scenes.map((scene) => (
            <article key={scene.title} className="science-film-scene">
              <div className="science-film-scene__time">{scene.time}</div>
              <div>
                <p className="eyebrow" style={{ marginBottom: 10 }}>{scene.title}</p>
                <p className="body-md" style={{ color: "var(--color-black)", marginBottom: 12 }}>
                  {scene.visual}
                </p>
                <p className="body-sm">{scene.caption}</p>
              </div>
            </article>
          ))}

          <div className="card" style={{ padding: 28 }}>
            <p className="eyebrow">Voiceover Direction</p>
            <p className="body-md">{content.voiceover}</p>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
