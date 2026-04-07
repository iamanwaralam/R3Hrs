import { useMemo } from "react";
import { useLocation } from "react-router-dom";
import { createSeoConfig } from "../utils/createSeoConfig";

export function usePageSeo({
  title,
  description,
  path = "/",
  image,
  schemas = [],
  openGraphType,
  robots,
  alternates
}) {
  const location = useLocation();

  return useMemo(
    () =>
      createSeoConfig({
        title,
        description,
        path,
        routePath: location.pathname,
        image,
        schemas,
        openGraphType,
        robots,
        alternates
      }),
    [alternates, description, image, location.pathname, openGraphType, path, robots, schemas, title]
  );
}
