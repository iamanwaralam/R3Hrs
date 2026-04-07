import Button from "../common/Button";
import ResponsiveImage from "../common/ResponsiveImage";
import SectionShell from "../common/SectionShell";
import { LocalizedLink } from "../common/LocalizedLink";
import { assetDelivery } from "../../constants/site";

export default function ProductSection({ product, onAddToCart }) {
  return (
    <SectionShell eyebrow="Recovery System" title="The First Structured Follicle Recovery System." tone="subtle">
      <div className="grid-2 grid-align-center">
        <div className="text-center">
          <ResponsiveImage
            asset={{ ...assetDelivery.product, src: product.image }}
            alt="R3 Hair Revitalizing Spray bottle and pack shot on a clean white clinical background."
            style={{ maxHeight: 520, margin: "0 auto", filter: "drop-shadow(0 34px 54px rgba(15,17,19,0.12))" }}
            loading="lazy"
            sizes="(min-width: 1200px) 460px, (min-width: 768px) 40vw, 80vw"
          />
        </div>
        <div className="stack-24">
          <p className="body-lg">{product.shortDescription}</p>
          <ul className="prose-list">
            {product.bullets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div>
            <p className="headline" style={{ fontSize: 52 }}>{product.currency} {product.price}</p>
            <p className="body-sm">{product.size} · Designed for a 90-day structured recovery protocol</p>
          </div>
          <div className="inline-actions">
            <Button onClick={onAddToCart}>Start Recovery Protocol</Button>
            <LocalizedLink className="quiet-link" to="/science">View Clinical Science</LocalizedLink>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
