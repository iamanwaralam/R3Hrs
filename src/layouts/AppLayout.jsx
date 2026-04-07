import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Footer from "../components/common/Footer";
import Navbar from "../components/common/Navbar";
import { getPublishedLocale } from "../utils/localeRouting";

export default function AppLayout({ children }) {
  const location = useLocation();

  useEffect(() => {
    const locale = getPublishedLocale(location.pathname);
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [location.pathname]);

  return (
    <div className="page-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">
        {children || <Outlet />}
      </main>
      <Footer />
    </div>
  );
}
