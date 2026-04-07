import { LocalizedLink } from "../common/LocalizedLink";
import SectionShell from "../common/SectionShell";

export default function ConciergeEntrySection({ content }) {
  return (
    <SectionShell
      eyebrow={content.eyebrow}
      title={content.title}
      description={content.description}
      tone="subtle"
    >
      <div className="grid-2" style={{ alignItems: "start" }}>
        <div className="stack-24">
          {content.steps.map((step, index) => (
            <article key={step.title} className="concierge-step">
              <div className="concierge-step__index">{String(index + 1).padStart(2, "0")}</div>
              <div>
                <p className="eyebrow" style={{ marginBottom: 10 }}>{step.title}</p>
                <p className="body-md" style={{ color: "var(--color-black)" }}>{step.body}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="card concierge-panel">
          <p className="eyebrow">Recovery Guidance</p>
          <div className="stack-16">
            {content.safeguards.map((item) => (
              <p key={item} className="body-md" style={{ color: "var(--color-black)" }}>
                {item}
              </p>
            ))}
          </div>

          <div className="inline-actions mt-32">
            <LocalizedLink to="/product" className="button button--primary">{content.primaryCta}</LocalizedLink>
            <LocalizedLink to="/science" className="quiet-link">{content.secondaryCta}</LocalizedLink>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
