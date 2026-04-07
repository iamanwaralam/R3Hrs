import { siteConfig } from "../constants/site.js";

export const DEFAULT_LOCALE = siteConfig.locales.default;
export const SUPPORTED_LOCALES = siteConfig.locales.supported;
export const PUBLISHED_LOCALES = siteConfig.locales.published;

export function normalizePath(path = "/") {
  if (!path) return "/";
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized.length > 1 ? normalized.replace(/\/+$/, "") : normalized;
}

export function getLocaleFromPath(pathname = "/") {
  const [, maybeLocale] = normalizePath(pathname).split("/");
  return SUPPORTED_LOCALES.includes(maybeLocale) ? maybeLocale : DEFAULT_LOCALE;
}

export function isLocalePublished(locale = DEFAULT_LOCALE) {
  return PUBLISHED_LOCALES.includes(locale);
}

export function getPublishedLocale(pathname = "/") {
  const locale = typeof pathname === "string" ? getLocaleFromPath(pathname) : pathname;
  return isLocalePublished(locale) ? locale : DEFAULT_LOCALE;
}

export function stripLocalePrefix(pathname = "/") {
  const normalized = normalizePath(pathname);
  const locale = getLocaleFromPath(normalized);
  if (locale === DEFAULT_LOCALE) return normalized;

  const stripped = normalized.replace(`/${locale}`, "") || "/";
  return stripped.startsWith("/") ? stripped : `/${stripped}`;
}

export function localizePath(path = "/", locale = DEFAULT_LOCALE) {
  const normalized = stripLocalePrefix(path);
  if (locale === DEFAULT_LOCALE) return normalized;
  return normalized === "/" ? `/${locale}` : `/${locale}${normalized}`;
}

export function buildAlternateLocaleLinks(path = "/") {
  const normalized = stripLocalePrefix(path);
  const publishedLocales = PUBLISHED_LOCALES.length ? PUBLISHED_LOCALES : [DEFAULT_LOCALE];

  return publishedLocales.reduce(
    (acc, locale) => ({
      ...acc,
      [locale]: localizePath(normalized, locale)
    }),
    {
      "x-default": localizePath(normalized, DEFAULT_LOCALE)
    }
  );
}
