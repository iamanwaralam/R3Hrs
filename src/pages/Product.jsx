import { lazy, useState } from "react";
import DeferredSection from "../components/common/DeferredSection";
import Seo from "../components/common/Seo";
import Button from "../components/common/Button";
import ResponsiveImage from "../components/common/ResponsiveImage";
import SectionShell from "../components/common/SectionShell";
import { LocalizedLink } from "../components/common/LocalizedLink";
import { homeContent, productData } from "../data/index";
import { getPageMeta } from "../data/pageMeta";
import { assetDelivery } from "../constants/site";
import { createCheckoutSession } from "../features/commerce/services/checkoutService";
import { usePageSeo } from "../hooks/usePageSeo";
import ConciergeFlowSectionStatic from "../features/professionals/components/ConciergeFlowSection";

const ConciergeFlowSection = import.meta.env.SSR
  ? ConciergeFlowSectionStatic
  : lazy(() => import("../features/professionals/components/ConciergeFlowSection"));

export default function ProductPage() {
  const [checkoutState, setCheckoutState] = useState({ status: "idle", message: "" });
  const seo = usePageSeo(getPageMeta("product"));

  async function handleCheckout() {
    setCheckoutState({ status: "loading", message: "" });

    try {
      const result = await createCheckoutSession([{ ...productData, quantity: 1 }]);

      if (result.success && result.checkoutUrl) {
        window.location.assign(result.checkoutUrl);
        return;
      }

      setCheckoutState({
        status: "error",
        message:
          result.message ||
          "Checkout is not connected in this environment yet. Please contact the team to complete your order."
      });
    } catch (error) {
      setCheckoutState({
        status: "error",
        message: error.message || "Checkout could not be started right now."
      });
    }
  }

  return (
    <>
      <Seo config={seo} />
      <SectionShell eyebrow="Recovery System" title="What is R3?" description={productData.shortDescription} titleAs="h1">
        <div className="grid-2 grid-align-center">
          <ResponsiveImage
            asset={{ ...assetDelivery.product, src: productData.image }}
            alt="R3 Hair Revitalizing Spray hero bottle render."
            style={{ maxHeight: 520, margin: "0 auto", filter: "drop-shadow(0 34px 54px rgba(15,17,19,0.12))" }}
            sizes="(min-width: 1200px) 460px, (min-width: 768px) 40vw, 80vw"
          />
          <div className="stack-24">
            <p className="headline" style={{ fontSize: 52 }}>{productData.currency} {productData.price}</p>
            <p className="body-sm">The First Structured Follicle Recovery System · 120 ml · Twice daily</p>
            <ul className="prose-list">
              {productData.protocol.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="inline-actions">
              <Button onClick={handleCheckout} disabled={checkoutState.status === "loading"}>
                {checkoutState.status === "loading" ? "Starting checkout..." : "Start Recovery Protocol"}
              </Button>
              <LocalizedLink className="quiet-link" to="/science">View Clinical Science</LocalizedLink>
            </div>
            {checkoutState.message ? (
              <p className="body-sm" role="status" aria-live="polite">
                {checkoutState.message}
              </p>
            ) : null}
            <div className="grid-3" style={{ gap: 14 }}>
              {[
                ["Cold processed", "Preserves the system logic before application begins."],
                ["Non-hormonal positioning", "Presented as a targeted scalp protocol, not a systemic route."],
                ["Protocol-led", "Structured for twice-daily adherence across the 90-day window."]
              ].map(([title, body]) => (
                <div key={title} className="card card-pad-18 card-subtle">
                  <p className="eyebrow" style={{ marginBottom: 8 }}>{title}</p>
                  <p className="body-sm">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionShell>

      <SectionShell eyebrow="System Roles" title="How R3 works" tone="subtle">
        <div className="grid-3">
          {[
            ["Redensyl®", "Stem cell activation"],
            ["AnaGain™", "Growth prolongation"],
            ["Baicapil™", "Follicle anchoring"]
          ].map(([title, body]) => (
            <div key={title} className="card card-pad-28">
              <p className="eyebrow" style={{ marginBottom: 8 }}>{title}</p>
              <p className="body-md" style={{ color: "var(--color-black)" }}>{body}</p>
            </div>
          ))}
        </div>
      </SectionShell>
      <DeferredSection minHeight={280}>
        <ConciergeFlowSection content={homeContent.concierge} />
      </DeferredSection>
    </>
  );
}
