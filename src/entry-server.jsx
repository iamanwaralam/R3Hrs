import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { Route, Routes } from "react-router-dom";
import { HelmetProvider } from "./lib/helmetAsync";
import AppLayout from "./layouts/AppLayout";
import HomePage from "./pages/Home";
import SciencePage from "./pages/Science";
import ProductPage from "./pages/Product";
import ProfessionalsPage from "./pages/Professionals";
import BlogPage from "./pages/Blog";
import BlogArticlePage from "./pages/BlogArticle";
import AuthorityPage from "./pages/Authority";
import ContactPage from "./pages/Contact";
import NotFoundPage from "./pages/NotFound";

function ServerRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/science" element={<SciencePage />} />
        <Route path="/product" element={<ProductPage />} />
        <Route path="/professionals" element={<ProfessionalsPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogArticlePage />} />
        <Route path="/authority" element={<AuthorityPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/ar" element={<HomePage />} />
        <Route path="/ar/science" element={<SciencePage />} />
        <Route path="/ar/product" element={<ProductPage />} />
        <Route path="/ar/professionals" element={<ProfessionalsPage />} />
        <Route path="/ar/blog" element={<BlogPage />} />
        <Route path="/ar/blog/:slug" element={<BlogArticlePage />} />
        <Route path="/ar/authority" element={<AuthorityPage />} />
        <Route path="/ar/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export function renderRoute(routePath = "/") {
  const helmetContext = {};
  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={routePath}>
        <ServerRoutes />
      </StaticRouter>
    </HelmetProvider>
  );

  return {
    html,
    helmet: helmetContext.helmet
  };
}
