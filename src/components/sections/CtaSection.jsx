import { useLocation, useNavigate } from "react-router-dom";
import Button from "../common/Button";
import { LocalizedLink } from "../common/LocalizedLink";
import SectionShell from "../common/SectionShell";
import { getLocaleFromPath, localizePath } from "../../utils/localeRouting";

export default function CtaSection({ content }) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <SectionShell eyebrow={content.eyebrow} title={content.title} description={content.body} align="center">
      <div style={{ display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap" }}>
        <Button onClick={() => navigate(localizePath("/product", getLocaleFromPath(location.pathname)))}>{content.primaryCta}</Button>
        <LocalizedLink className="quiet-link" to="/science">
          {content.secondaryCta}
        </LocalizedLink>
      </div>
    </SectionShell>
  );
}
