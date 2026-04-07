import { writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { getSeoEntries } from "../src/data/pageMeta.js";
import { siteConfig } from "../src/constants/site.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const distDir = path.join(projectRoot, "dist");
const sitemapPath = path.join(distDir, "sitemap.xml");

function buildUrlNode(pathname) {
  return `  <url><loc>${siteConfig.baseUrl}${pathname}</loc></url>`;
}

async function main() {
  const entries = getSeoEntries();
  const uniquePaths = [...new Set(entries.map((entry) => entry.path))];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${uniquePaths
    .map(buildUrlNode)
    .join("\n")}\n</urlset>\n`;

  await writeFile(sitemapPath, xml, "utf8");
}

main().catch((error) => {
  console.error("[generate-sitemap]", error);
  process.exitCode = 1;
});
