import SectionShell from "../common/SectionShell";
import { LocalizedLink } from "../common/LocalizedLink";

export default function WhitepaperAuthoritySection({ content }) {
  return (
    <SectionShell
      eyebrow={content.eyebrow}
      title={content.title}
      description={content.description}
    >
      <div className="card whitepaper-frame">
        <div className="whitepaper-frame__intro">
          <p className="eyebrow">Featured Whitepaper</p>
          <h3 className="headline" style={{ fontSize: 40, maxWidth: 760 }}>{content.subtitle}</h3>
        </div>

        <div className="grid-2">
          {content.sections.map((section) => (
            <article key={section.title} className="whitepaper-section">
              <p className="eyebrow" style={{ marginBottom: 10 }}>{section.title}</p>
              <p className="body-md" style={{ color: "var(--color-black)" }}>{section.body}</p>
            </article>
          ))}
        </div>

        <div className="inline-actions" style={{ marginTop: 36 }}>
          <LocalizedLink to="/contact" className="button button--primary">{content.primaryCta}</LocalizedLink>
          <LocalizedLink to="/science" className="quiet-link">{content.secondaryCta}</LocalizedLink>
        </div>
      </div>
    </SectionShell>
  );
}
