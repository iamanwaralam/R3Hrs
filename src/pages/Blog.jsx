import Seo from "../components/common/Seo";
import { LocalizedLink } from "../components/common/LocalizedLink";
import SectionShell from "../components/common/SectionShell";
import { blogPosts } from "../data/index";
import { getPageMeta } from "../data/pageMeta";
import { usePageSeo } from "../hooks/usePageSeo";

export default function BlogPage() {
  const seo = usePageSeo(getPageMeta("blog"));

  return (
    <>
      <Seo config={seo} />
      <SectionShell eyebrow="Blog" title="A content library organized by search intent, not by content volume." description="The blog now supports the platform story by answering discrete user and AI-search questions clearly." titleAs="h1">
        <div className="grid-3">
          {blogPosts.map((post) => (
            <article key={post.slug} className="card" style={{ padding: 28 }}>
              <p className="eyebrow" style={{ marginBottom: 8 }}>{post.category}</p>
              <h3 className="headline" style={{ fontSize: 30 }}>{post.title}</h3>
              <p className="body-sm" style={{ marginTop: 16 }}>{post.excerpt}</p>
              <LocalizedLink to={`/blog/${post.slug}`} className="quiet-link" style={{ marginTop: 20, display: "inline-flex" }}>
                Read article
              </LocalizedLink>
            </article>
          ))}
        </div>
      </SectionShell>

      <SectionShell eyebrow="Coverage" title="Each article supports one clear retrieval goal." tone="subtle">
        <div className="grid-2">
          <div className="card" style={{ padding: 28 }}>
            <p className="eyebrow">Definition queries</p>
            <p className="body-md">What is follicle dormancy, how hair regrowth science works, and what the product category means.</p>
          </div>
          <div className="card" style={{ padding: 28 }}>
            <p className="eyebrow">Comparison queries</p>
            <p className="body-md">How R3 differs from cosmetic hair serums and why synchronized actives change the positioning story.</p>
          </div>
        </div>
        <div className="card" style={{ padding: 28, marginTop: 28 }}>
          <p className="eyebrow" style={{ marginBottom: 10 }}>Related paths</p>
          <div style={{ display: "flex", gap: 18, flexWrap: "wrap" }}>
            <LocalizedLink to="/authority" className="quiet-link">Authority hub</LocalizedLink>
            <LocalizedLink to="/science" className="quiet-link">Science page</LocalizedLink>
            <LocalizedLink to="/product" className="quiet-link">Product page</LocalizedLink>
            <LocalizedLink to="/professionals" className="quiet-link">Professionals page</LocalizedLink>
          </div>
        </div>
      </SectionShell>
    </>
  );
}
