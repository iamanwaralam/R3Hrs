import { lazy, useMemo } from "react";
import DeferredSection from "../components/common/DeferredSection";
import Seo from "../components/common/Seo";
import BreakthroughSection from "../components/sections/BreakthroughSection";
import TimelineSection from "../components/sections/TimelineSection";
import CtaSectionStatic from "../components/sections/CtaSection";
import UseCasesSectionStatic from "../components/sections/UseCasesSection";
import { faqItems, homeContent, productData, testimonials } from "../data/index";
import { getPageMeta } from "../data/pageMeta";
import { HeroEntry, ProblemDefinition } from "../features/acquisition";
import FaqExperienceStatic from "../features/acquisition/components/FaqExperience";
import ProductShowcaseStatic from "../features/commerce/components/ProductShowcase";
import ProofExperienceStatic from "../features/commerce/components/ProofExperience";
import ProtocolExperienceStatic from "../features/commerce/components/ProtocolExperience";
import { usePageSeo } from "../hooks/usePageSeo";
import TriActiveSystem from "../modules/science/TriActiveSystem";
import { useNavigate } from "react-router-dom";

const ProductShowcase = import.meta.env.SSR
  ? ProductShowcaseStatic
  : lazy(() => import("../features/commerce/components/ProductShowcase"));
const ProofExperience = import.meta.env.SSR
  ? ProofExperienceStatic
  : lazy(() => import("../features/commerce/components/ProofExperience"));
const UseCasesSection = import.meta.env.SSR
  ? UseCasesSectionStatic
  : lazy(() => import("../components/sections/UseCasesSection"));
const ProtocolExperience = import.meta.env.SSR
  ? ProtocolExperienceStatic
  : lazy(() => import("../features/commerce/components/ProtocolExperience"));
const FaqExperience = import.meta.env.SSR
  ? FaqExperienceStatic
  : lazy(() => import("../features/acquisition/components/FaqExperience"));
const CtaSection = import.meta.env.SSR
  ? CtaSectionStatic
  : lazy(() => import("../components/sections/CtaSection"));

export default function HomePage() {
  const navigate = useNavigate();

  const seo = usePageSeo(useMemo(() => getPageMeta("home"), []));
  const priorityTrustSignals = useMemo(
    () => [
      {
        title: "Cold-processed integrity",
        body: "The system story starts with preserving sensitive actives before recovery claims are made."
      },
      {
        title: "Manufacturer-attributed evidence",
        body: "Credibility blocks connect each active to attributed supplier data instead of vague product language."
      },
      {
        title: "90-day protocol clarity",
        body: "The site frames progress through a structured recovery window rather than an instant-results promise."
      }
    ],
    []
  );

  return (
    <>
      <Seo config={seo} />
      <HeroEntry content={homeContent.hero} productImage={productData.image} onPrimaryClick={() => navigate("/product")} />
      <BreakthroughSection content={homeContent.breakthrough} />
      <section className="surface-subtle">
        <div className="container" style={{ paddingBottom: 20 }}>
          <div className="grid-3">
            {priorityTrustSignals.map((signal) => (
              <div key={signal.title} className="card card-pad-24">
                <p className="eyebrow" style={{ marginBottom: 8 }}>{signal.title}</p>
                <p className="body-sm">{signal.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ProblemDefinition content={homeContent.problem} />
      <ProductShowcase product={productData} onAddToCart={() => navigate("/product")} />
      <TriActiveSystem solutionContent={homeContent.solution} scienceContent={homeContent.sciencePreview} />
      <TimelineSection content={homeContent.timeline} />
      <DeferredSection>
        <ProofExperience credibility={homeContent.credibility} beforeAfter={homeContent.beforeAfter} testimonials={testimonials} trust={homeContent.trust} />
      </DeferredSection>
      <DeferredSection>
        <UseCasesSection content={homeContent.useCases} />
      </DeferredSection>
      <DeferredSection>
        <ProtocolExperience content={homeContent.protocol} />
      </DeferredSection>
      <DeferredSection>
        <FaqExperience content={homeContent.faqSummary} items={faqItems} />
      </DeferredSection>
      <DeferredSection>
        <CtaSection content={homeContent.cta} />
      </DeferredSection>
    </>
  );
}
