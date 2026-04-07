import { assetDelivery, siteConfig } from "../constants/site.js";
import {
  buildAlternateLocaleLinks,
  getLocaleFromPath,
  getPublishedLocale,
  localizePath
} from "./localeRouting.js";

export function createSeoConfig({
  title,
  description,
  path = "/",
  routePath = path,
  image = assetDelivery.product.src,
  schemas = [],
  openGraphType = "website",
  robots,
  alternates: alternatesEnabled = true
}) {
  const routeLocale = getLocaleFromPath(routePath);
  const contentLocale = getPublishedLocale(routeLocale);
  const localizedPath = localizePath(path, contentLocale);
  const alternates = alternatesEnabled ? buildAlternateLocaleLinks(path) : {};
  const resolvedSchemas = typeof schemas === "function" ? schemas(contentLocale) : schemas;

  return {
    title: `${title} | ${siteConfig.brand}`,
    description,
    canonical: `${siteConfig.baseUrl}${localizedPath}`,
    robots:
      robots ||
      (routeLocale === contentLocale
        ? "index,follow,max-image-preview:large"
        : "noindex,follow,max-image-preview:large"),
    language: contentLocale,
    routeLocale,
    contentLocale,
    alternates: Object.entries(alternates).map(([hrefLang, href]) => ({
      hrefLang,
      href: `${siteConfig.baseUrl}${href}`
    })),
    openGraph: {
      title,
      description,
      url: `${siteConfig.baseUrl}${localizedPath}`,
      image: `${siteConfig.baseUrl}${image}`,
      locale: contentLocale,
      type: openGraphType
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      image: `${siteConfig.baseUrl}${image}`
    },
    schemas: resolvedSchemas
  };
}
