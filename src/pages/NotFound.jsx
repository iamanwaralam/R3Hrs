import Seo from "../components/common/Seo";
import SectionShell from "../components/common/SectionShell";
import { LocalizedLink } from "../components/common/LocalizedLink";
import { getPageMeta } from "../data/pageMeta";
import { usePageSeo } from "../hooks/usePageSeo";

export default function NotFoundPage() {
  const seo = usePageSeo(getPageMeta("notFound"));

  return (
    <>
      <Seo config={seo} />
      <SectionShell
        eyebrow="404"
        title="The page you requested is outside the published R3 recovery pathways."
        description="Use one of the core routes below to return to the product system, the science narrative, or direct specialist contact."
        align="center"
        titleAs="h1"
      >
        <div className="card card-pad-32" style={{ maxWidth: 860, margin: "0 auto" }}>
          <div className="inline-actions inline-actions--center" style={{ justifyContent: "center" }}>
            <LocalizedLink className="button button--primary" to="/product">
              View Product
            </LocalizedLink>
            <LocalizedLink className="button button--secondary" to="/science">
              Explore Science
            </LocalizedLink>
            <LocalizedLink className="button button--secondary" to="/contact">
              Contact Specialist
            </LocalizedLink>
          </div>

          <div className="grid-3 mt-32">
            {[
              ["System clarity", "Return to the structured follicle recovery pathway instead of navigating blind."],
              ["Evidence first", "Use the science route to reconnect with the formulation logic and protocol story."],
              ["Human recovery path", "Use direct contact if you were looking for specialist guidance or next-step support."]
            ].map(([title, body]) => (
              <div key={title} className="card card-pad-24 card-subtle">
                <p className="eyebrow" style={{ marginBottom: 8 }}>{title}</p>
                <p className="body-sm">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionShell>
    </>
  );
}
