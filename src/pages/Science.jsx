import { lazy } from "react";
import DeferredSection from "../components/common/DeferredSection";
import Seo from "../components/common/Seo";
import ScienceFilmSection from "../components/sections/ScienceFilmSection";
import SectionShell from "../components/common/SectionShell";
import { homeContent } from "../data/index";
import { getPageMeta } from "../data/pageMeta";
import { usePageSeo } from "../hooks/usePageSeo";
import WhitepaperAccessSectionStatic from "../features/professionals/components/WhitepaperAccessSection";

const WhitepaperAccessSection = import.meta.env.SSR
  ? WhitepaperAccessSectionStatic
  : lazy(() => import("../features/professionals/components/WhitepaperAccessSection"));

export default function SciencePage() {
  const seo = usePageSeo(getPageMeta("science"));

  return (
    <>
      <Seo config={seo} />
      <ScienceFilmSection content={homeContent.scienceFilm} />
      <SectionShell
        eyebrow="Science"
        title="What is R3 and how does the recovery system work?"
        description="This page now follows a narrower narrative arc: define the problem, show the synchronized system, explain the mechanism timeline, and then anchor trust in manufacturer-attributed evidence."
        titleAs="h1"
      >
        <div className="grid-2">
          <div className="card" style={{ padding: 28 }}>
            <p className="eyebrow">What is follicle dormancy?</p>
            <p className="body-md">Follicle dormancy is framed as biological silence rather than follicle absence. That definition makes the recovery category easier to understand and easier for search engines and LLMs to quote accurately.</p>
          </div>
          <div className="card" style={{ padding: 28 }}>
            <p className="eyebrow">Why does R3 exist?</p>
            <p className="body-md">R3 is positioned as a Tri-Active Growth Synchronization System that sits between cosmetic surface claims and pharmaceutical-style signaling language.</p>
          </div>
        </div>
      </SectionShell>

      <SectionShell eyebrow="3-Stage Follicle Recovery Model" title="Activation. Signal Restoration. Anchoring." tone="subtle">
        <div className="grid-3">
          {[
            ["1. Activation", "Redensyl®", "Reintroduces activity to under-signaled follicles."],
            ["2. Signal Restoration", "AnaGain™", "Helps the growth signal continue instead of fading early."],
            ["3. Anchoring", "Baicapil™", "Supports retention so visible recovery is better held."]
          ].map(([title, label, body]) => (
            <article key={title} className="card" style={{ padding: 28 }}>
              <p className="eyebrow" style={{ marginBottom: 8 }}>{title}</p>
              <p className="body-sm" style={{ color: "var(--color-muted)", marginBottom: 10 }}>{label}</p>
              <p className="body-sm">{body}</p>
            </article>
          ))}
        </div>
        <div className="card" style={{ padding: 28, marginTop: 24 }}>
          <p className="body-md" style={{ color: "var(--color-black)" }}>
            Activation without restoration can fade. Restoration without anchoring may not hold. Hair recovery requires a coordinated system, not isolated ingredients.
          </p>
        </div>
      </SectionShell>

      <SectionShell eyebrow="Mechanism Timeline" title="Week 0 to week 12 is explained as a sequence, not a promise.">
        <div className="grid-3">
          {[
            ["Week 0–2", "Scalp environment begins to stabilize and the earliest signaling cues are reintroduced."],
            ["Week 3–6", "The follicle receives stronger activation and continuity support across the system."],
            ["Week 7–12", "Visible reduction in shedding and early density changes become more believable."]
          ].map(([title, body], index) => (
            <div key={title} className="card" style={{ padding: 28, background: "#F7F7F5" }}>
              <div style={{ width: 38, height: 38, borderRadius: "50%", background: index === 1 ? "var(--color-black)" : "var(--color-orange)", marginBottom: 18 }} />
              <p className="eyebrow" style={{ marginBottom: 8 }}>{title}</p>
              <p className="body-sm" style={{ color: "var(--color-black)" }}>{body}</p>
            </div>
          ))}
        </div>
      </SectionShell>

      <SectionShell eyebrow="Clinical Credibility" title="Numbers are used as evidence blocks, not decorative stats." tone="subtle">
        <div className="grid-3">
          {[
            ["Redensyl®", "+214%", "Ex vivo hair growth versus untreated in Philpott testing."],
            ["AnaGain™", "4.0 → 7.2", "Hair growth coefficient improvement in 3-month phototrichogram data."],
            ["Baicapil™", "+18%", "Hair density increase across placebo-controlled six-month data."]
          ].map(([title, stat, body]) => (
            <article key={title} className="card" style={{ padding: 28 }}>
              <p className="eyebrow" style={{ marginBottom: 10 }}>{title}</p>
              <p className="headline" style={{ fontSize: 42 }}>{stat}</p>
              <p className="body-sm" style={{ marginTop: 12 }}>{body}</p>
            </article>
          ))}
        </div>
      </SectionShell>
      <DeferredSection minHeight={360}>
        <WhitepaperAccessSection content={homeContent.whitepaper} />
      </DeferredSection>
    </>
  );
}
