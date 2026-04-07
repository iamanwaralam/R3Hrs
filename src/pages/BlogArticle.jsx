import { useMemo } from "react";
import { useParams } from "react-router-dom";
import { LocalizedLink } from "../components/common/LocalizedLink";
import Seo from "../components/common/Seo";
import SectionShell from "../components/common/SectionShell";
import { blogPosts } from "../data/index";
import { getBlogArticleMeta } from "../data/pageMeta";
import { usePageSeo } from "../hooks/usePageSeo";

export default function BlogArticlePage() {
  const { slug } = useParams();
  const article = blogPosts.find((entry) => entry.slug === slug) ?? blogPosts[0];

  const seo = usePageSeo(useMemo(() => getBlogArticleMeta(article), [article]));

  return (
    <>
      <Seo config={seo} />
      <SectionShell eyebrow={article.category} title={article.title} description={article.excerpt} titleAs="h1">
        <div className="card" style={{ padding: 32 }}>
          <div className="grid-3" style={{ marginBottom: 24 }}>
            <div>
              <p className="eyebrow" style={{ marginBottom: 6 }}>What is it?</p>
              <p className="body-sm">A focused article written for one query class.</p>
            </div>
            <div>
              <p className="eyebrow" style={{ marginBottom: 6 }}>Why it matters</p>
              <p className="body-sm">Structured for clean extraction by users and answer engines.</p>
            </div>
            <div>
              <p className="eyebrow" style={{ marginBottom: 6 }}>Intent</p>
              <p className="body-sm">{article.category}</p>
            </div>
          </div>
          {article.body.map((paragraph) => (
            <p key={paragraph} className="body-md" style={{ marginBottom: 20 }}>
              {paragraph}
            </p>
          ))}
          <div className="card" style={{ padding: 24, marginTop: 24, background: "#F7F7F5" }}>
            <p className="eyebrow" style={{ marginBottom: 10 }}>Continue exploring</p>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <LocalizedLink to="/science" className="quiet-link">Science</LocalizedLink>
              <LocalizedLink to="/product" className="quiet-link">Product</LocalizedLink>
              <LocalizedLink to="/authority" className="quiet-link">Authority hub</LocalizedLink>
              <LocalizedLink to="/professionals" className="quiet-link">Professionals</LocalizedLink>
            </div>
          </div>
        </div>
      </SectionShell>
    </>
  );
}
