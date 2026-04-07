import { Link, NavLink, useLocation } from "react-router-dom";
import { getPublishedLocale, localizePath } from "../../utils/localeRouting";

function resolveLocalizedDestination(to, pathname) {
  const locale = getPublishedLocale(pathname);

  if (typeof to === "string") {
    return localizePath(to, locale);
  }

  if (to && typeof to === "object" && to.pathname) {
    return {
      ...to,
      pathname: localizePath(to.pathname, locale)
    };
  }

  return to;
}

export function LocalizedLink({ to, ...props }) {
  const location = useLocation();
  return <Link to={resolveLocalizedDestination(to, location.pathname)} {...props} />;
}

export function LocalizedNavLink({ to, ...props }) {
  const location = useLocation();
  return <NavLink to={resolveLocalizedDestination(to, location.pathname)} {...props} />;
}
