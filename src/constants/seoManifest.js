import { getSeoEntries } from "../data/pageMeta.js";

function buildAliasEntries(entries) {
  return entries.map((entry) => ({
    ...entry,
    routePath: entry.routePath === "/" ? "/ar" : `/ar${entry.routePath}`
  }));
}

export function getSeoManifest() {
  const englishEntries = getSeoEntries();
  const arabicAliasEntries = buildAliasEntries(englishEntries);
  return [...englishEntries, ...arabicAliasEntries];
}
