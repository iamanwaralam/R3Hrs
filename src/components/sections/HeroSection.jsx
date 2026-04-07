import Button from "../common/Button";
import { LocalizedLink } from "../common/LocalizedLink";
import { assetDelivery } from "../../constants/site";
import ResponsiveImage from "../common/ResponsiveImage";

export default function HeroSection({ content, productImage, onPrimaryClick }) {
  return (
    <section className="surface-subtle">
      <div className="container section-shell">
        <div className="card hero-card" style={{ overflow: "hidden", boxShadow: "var(--shadow-soft)", background: "linear-gradient(180deg, rgba(255,255,255,0.98) 0%, rgba(250,249,246,0.96) 100%)" }}>
          <div className="hero-grid">
            <div className="hero-copy">
              <h1 className="display">
                {content.title[0]} {content.title[1]}
                <br />
                {content.title[2]}
              </h1>
              <p className="body-lg hero-subcopy">{content.description}</p>
              <div className="hero-actions inline-actions inline-actions--center inline-actions--18">
                <Button onClick={onPrimaryClick}>{content.primaryCta}</Button>
                <LocalizedLink className="quiet-link" to="/science">
                  {content.secondaryCta}
                </LocalizedLink>
              </div>
            </div>
            <div className="hero-image-frame">
              <ResponsiveImage
                asset={{ ...assetDelivery.product, src: productImage }}
                alt="R3 Hair Revitalizing Spray bottle isolated on a quiet gallery background with soft reflection."
                className="hero-image"
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 1200px) 640px, (min-width: 768px) 56vw, 86vw"
              />
            </div>
          </div>
        </div>
        <div className="badge-row" style={{ marginTop: 34 }}>
          {content.badges.map((badge) => (
            <span key={badge} className="badge">
              {badge}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
