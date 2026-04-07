export default function SectionShell({
  eyebrow,
  title,
  description,
  align = "left",
  children,
  tone = "default",
  tight = false,
  titleAs = "h2"
}) {
  const TitleTag = titleAs;

  return (
    <section className={`${tone === "subtle" ? "surface-subtle" : ""}`} style={{ borderTop: tone === "default" ? "1px solid rgba(15,17,19,0.04)" : "none" }}>
      <div className={`container ${tight ? "section-shell section-shell--tight" : "section-shell"}`}>
        {(eyebrow || title || description) && (
          <div className={align === "center" ? "text-center" : ""} style={{ maxWidth: 720, margin: align === "center" ? "0 auto 92px" : "0 0 92px" }}>
            {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
            {title ? <TitleTag className="headline">{title}</TitleTag> : null}
            {description ? <p className="body-md" style={{ marginTop: 20, maxWidth: align === "center" ? 620 : 660, marginInline: align === "center" ? "auto" : "0" }}>{description}</p> : null}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
