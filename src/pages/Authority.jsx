import Seo from "../components/common/Seo";
import { LocalizedLink } from "../components/common/LocalizedLink";
import SectionShell from "../components/common/SectionShell";
import { authorityGuides } from "../data/index";
import { getPageMeta } from "../data/pageMeta";
import { usePageSeo } from "../hooks/usePageSeo";

export default function AuthorityPage() {
  const seo = usePageSeo(getPageMeta("authority"));

  return (
    <>
      <Seo config={seo} />
      <SectionShell
        eyebrow="Authority Hub"
        title="Long-form answers designed for search, AI retrieval, and clinical clarity."
        description="This page deepens topical authority with clear definitions, mechanism summaries, and protocol explanations that can be understood quickly and cited cleanly."
        titleAs="h1"
      >
        <div className="grid-3">
          {authorityGuides.map((guide) => (
            <article key={guide.slug} className="card" style={{ padding: 28 }}>
              <p className="eyebrow" style={{ marginBottom: 8 }}>{guide.category}</p>
              <h2 className="headline" style={{ fontSize: 32 }}>{guide.title}</h2>
              <p className="body-sm" style={{ marginTop: 16 }}>{guide.excerpt}</p>
              <div className="stack-16" style={{ marginTop: 20 }}>
                {guide.points.map((point) => (
                  <p key={point} className="body-sm">{point}</p>
                ))}
              </div>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginTop: 22 }}>
                {guide.links.map((item) => (
                  <LocalizedLink key={item.href} to={item.href} className="quiet-link">
                    {item.label}
                  </LocalizedLink>
                ))}
              </div>
            </article>
          ))}
        </div>
      </SectionShell>
    </>
  );
}
