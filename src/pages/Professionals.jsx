import { lazy } from "react";
import DeferredSection from "../components/common/DeferredSection";
import Seo from "../components/common/Seo";
import { LocalizedLink } from "../components/common/LocalizedLink";
import SectionShell from "../components/common/SectionShell";
import { homeContent } from "../data/index";
import { getPageMeta } from "../data/pageMeta";
import { usePageSeo } from "../hooks/usePageSeo";
import WhitepaperAccessSectionStatic from "../features/professionals/components/WhitepaperAccessSection";

const WhitepaperAccessSection = import.meta.env.SSR
  ? WhitepaperAccessSectionStatic
  : lazy(() => import("../features/professionals/components/WhitepaperAccessSection"));

export default function ProfessionalsPage() {
  const seo = usePageSeo(getPageMeta("professionals"));

  return (
    <>
      <Seo config={seo} />
      <SectionShell eyebrow="Professionals" title="Who should use R3?" description="This page now mirrors the platform structure: formulation logic first, protocol fit second, professional action third." titleAs="h1">
        <div className="grid-3">
          {["Published concentration story", "Structured protocol explanation", "Direct contact path for clinics"].map((item) => (
            <div key={item} className="card card-pad-24">
              <p className="body-md" style={{ color: "var(--color-black)" }}>{item}</p>
            </div>
          ))}
        </div>
        <div className="grid-3 mt-24">
          {[
            ["Evidence-led explanation", "Active roles are explained with supporting proof blocks, not cosmetic-first claims."],
            ["Professional contact path", "The consultation flow points users toward science, authority, and direct enquiry."],
            ["Recovery-window framing", "The protocol is explained as a structured 90-day recovery sequence suitable for guided discussions."]
          ].map(([title, body]) => (
            <div key={title} className="card card-pad-24 card-subtle">
              <p className="eyebrow" style={{ marginBottom: 8 }}>{title}</p>
              <p className="body-sm">{body}</p>
            </div>
          ))}
        </div>
      </SectionShell>

      <SectionShell eyebrow="Clinical Integration" title="Designed for consultation-room clarity." tone="subtle">
        <div className="grid-2">
          <div className="card card-pad-28">
            <p className="eyebrow">Who is it for?</p>
            <p className="body-md">Clinics working with early-stage thinning, post-procedural maintenance, and users seeking a non-hormonal topical support path.</p>
          </div>
          <div className="card card-pad-28">
            <p className="eyebrow">Why it matters</p>
            <p className="body-md">The product story is built around synchronized actives and preserved formulation integrity, which makes the explanation more credible in a professional setting.</p>
          </div>
        </div>
        <div className="card card-pad-28 mt-28">
          <p className="eyebrow" style={{ marginBottom: 10 }}>Related paths</p>
          <div className="inline-actions">
            <LocalizedLink to="/science" className="quiet-link">Science page</LocalizedLink>
            <LocalizedLink to="/authority" className="quiet-link">Authority hub</LocalizedLink>
            <LocalizedLink to="/blog" className="quiet-link">Blog library</LocalizedLink>
            <LocalizedLink to="/product" className="quiet-link">Protocol page</LocalizedLink>
          </div>
        </div>
      </SectionShell>

      <SectionShell eyebrow={homeContent.brochureEvidence.eyebrow} title="Deeper brochure-derived points belong here, not in the hero." description={homeContent.brochureEvidence.title}>
        <div className="card" style={{ overflow: "hidden" }}>
          <table className="comparison-table">
            <thead>
              <tr>
                <th>Ingredient</th>
                <th>Role</th>
                <th>Primary proof</th>
                <th>Supporting detail</th>
                <th>Source</th>
              </tr>
            </thead>
            <tbody>
              {homeContent.brochureEvidence.rows.map((row) => (
                <tr key={row.ingredient}>
                  <td>{row.ingredient}</td>
                  <td>{row.role}</td>
                  <td>{row.primary}</td>
                  <td>{row.secondary}</td>
                  <td>{row.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionShell>
      <DeferredSection minHeight={360}>
        <WhitepaperAccessSection content={homeContent.whitepaper} />
      </DeferredSection>
    </>
  );
}
