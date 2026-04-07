import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { assetDelivery } from "../../constants/site";
import { primaryNavigation } from "../../constants/navigation";
import { LocalizedNavLink } from "./LocalizedLink";
import ResponsiveImage from "./ResponsiveImage";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const panelRef = useRef(null);
  const toggleRef = useRef(null);
  const location = useLocation();

  const navLinks = useMemo(
    () =>
      primaryNavigation.map((item) => (
        <LocalizedNavLink
          key={item.href}
          to={item.href}
          className="navbar__link"
          style={({ isActive }) => ({
            fontSize: 14,
            color: isActive ? "var(--color-orange)" : "var(--color-sub)",
            fontWeight: 500
          })}
          onClick={() => setMenuOpen(false)}
        >
          {item.label}
        </LocalizedNavLink>
      )),
    []
  );

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const panel = panelRef.current;
    const focusableSelectors =
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

    const focusable = panel ? [...panel.querySelectorAll(focusableSelectors)] : [];
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    first?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || focusable.length === 0) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="navbar-shell" style={{ position: "sticky", top: 0, zIndex: 20, backdropFilter: "blur(20px)", background: "rgba(255,255,255,0.82)", borderBottom: "1px solid rgba(15,17,19,0.06)" }}>
      <div className="container navbar">
        <LocalizedNavLink to="/" aria-label="R3 homepage" style={{ display: "inline-flex", alignItems: "center" }}>
          <ResponsiveImage
            asset={assetDelivery.logo}
            loading="eager"
            fetchPriority="high"
            style={{ width: 96, height: "auto", display: "block" }}
          />
        </LocalizedNavLink>
        <nav className="navbar__desktop" aria-label="Primary">
          {navLinks}
        </nav>
        <button
          ref={toggleRef}
          type="button"
          className="navbar__toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </div>
      {menuOpen ? <button type="button" className="navbar__backdrop" aria-label="Close navigation menu" onClick={() => setMenuOpen(false)} /> : null}
      <div
        id="mobile-navigation"
        ref={panelRef}
        className={`navbar__panel${menuOpen ? " is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <nav className="navbar__panel-nav" aria-label="Mobile primary">
          {navLinks}
        </nav>
      </div>
    </header>
  );
}
