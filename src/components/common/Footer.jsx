import { siteConfig } from "../../constants/site";
import { LocalizedNavLink } from "./LocalizedLink";

export default function Footer() {
  return (
    <footer style={{ background: "#0F1113", color: "#C6CBD1" }}>
      <div className="container section-shell section-shell--tight">
        <div className="grid-3">
          <div className="stack-16">
            <p className="headline" style={{ color: "#fff", fontSize: 36 }}>R3</p>
            <p className="body-sm">A premium follicle recovery platform built for search, commerce, and clinical credibility.</p>
          </div>
          <div className="stack-16">
            <p className="eyebrow" style={{ color: "#8A9198", marginBottom: 0 }}>Entity Signals</p>
            <p className="body-sm">Redensyl®</p>
            <p className="body-sm">AnaGain™</p>
            <p className="body-sm">Baicapil™</p>
            <p className="body-sm">Follicle dormancy</p>
            <LocalizedNavLink className="body-sm" to="/authority" style={{ color: "var(--color-orange)" }}>
              Authority hub
            </LocalizedNavLink>
          </div>
          <div className="stack-16">
            <p className="eyebrow" style={{ color: "#8A9198", marginBottom: 0 }}>Contact</p>
            <p className="body-sm">{siteConfig.organization.email}</p>
            <p className="body-sm">{siteConfig.organization.address}</p>
            <LocalizedNavLink className="body-sm" to="/contact" style={{ color: "var(--color-orange)" }}>
              Contact page
            </LocalizedNavLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
