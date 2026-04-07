import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";
import { getSeoManifest } from "../src/constants/seoManifest.js";
import { getPublishedLocale } from "../src/utils/localeRouting.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const distDir = path.join(projectRoot, "dist");
const distIndexPath = path.join(distDir, "index.html");
const prerenderTempDir = path.join(projectRoot, ".prerender-temp");

function createFontMarkup() {
  return `
    <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
    <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      rel="preload"
      as="style"
      href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Outfit:wght@300;400;500;600;700;800&display=swap"
      onload="this.onload=null;this.rel='stylesheet'"
    />
    <noscript>
      <link
        href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Outfit:wght@300;400;500;600;700;800&display=swap"
        rel="stylesheet"
      />
    </noscript>`.trim();
}

function buildHelmetMarkup(helmet) {
  return [
    helmet?.title?.toString() || "",
    helmet?.priority?.toString?.() || "",
    helmet?.meta?.toString() || "",
    helmet?.link?.toString() || "",
    helmet?.script?.toString() || ""
  ]
    .filter(Boolean)
    .join("\n  ");
}

function injectPrerenderedHtml(template, routePath, rendered) {
  const language = getPublishedLocale(routePath);
  const headMarkup = buildHelmetMarkup(rendered.helmet);
  const withLang = template.replace(/<html lang="[^"]*">/, `<html lang="${language}">`);
  const cleaned = withLang
    .replace(/<title>[\s\S]*?<\/title>/i, "")
    .replace(/<link rel="dns-prefetch"[\s\S]*?>/gi, "")
    .replace(/<link rel="preconnect"[\s\S]*?>/gi, "")
    .replace(/<link[^>]*fonts\.googleapis\.com[^>]*>/gi, "")
    .replace(/<noscript>[\s\S]*?fonts\.googleapis\.com[\s\S]*?<\/noscript>/gi, "")
    .replace(/<meta name="description"[\s\S]*?>/gi, "")
    .replace(/<meta name="robots"[\s\S]*?>/gi, "")
    .replace(/<link rel="canonical"[\s\S]*?>/gi, "")
    .replace(/<link rel="alternate"[\s\S]*?>/gi, "")
    .replace(/<meta property="og:[^"]+"[\s\S]*?>/gi, "")
    .replace(/<meta name="twitter:[^"]+"[\s\S]*?>/gi, "")
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/gi, "");

  return cleaned
    .replace("</head>", `  ${createFontMarkup()}\n  ${headMarkup}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${rendered.html}</div>`);
}

function resolveOutputPath(routePath) {
  const normalized = routePath === "/" ? "" : routePath.replace(/^\//, "");
  return path.join(distDir, normalized, "index.html");
}

async function main() {
  const template = await readFile(distIndexPath, "utf8");
  const manifest = getSeoManifest();
  await rm(prerenderTempDir, { recursive: true, force: true });

  await build({
    root: projectRoot,
    configFile: path.join(projectRoot, "vite.config.js"),
    logLevel: "error",
    build: {
      ssr: path.join(projectRoot, "src/entry-server.jsx"),
      outDir: prerenderTempDir,
      emptyOutDir: true,
      minify: false,
      rollupOptions: {
        output: {
          format: "es",
          entryFileNames: "entry-server.mjs"
        }
      }
    }
  });

  try {
    const { renderRoute } = await import(pathToFileURL(path.join(prerenderTempDir, "entry-server.mjs")).href);

    for (const entry of manifest) {
      const rendered = renderRoute(entry.routePath);
      const html = injectPrerenderedHtml(template, entry.routePath, rendered);
      const outputPath = resolveOutputPath(entry.routePath);
      await mkdir(path.dirname(outputPath), { recursive: true });
      await writeFile(outputPath, html, "utf8");
    }

    const notFoundRendered = renderRoute("/404");
    const notFoundHtml = injectPrerenderedHtml(template, "/404", notFoundRendered);
    await writeFile(path.join(distDir, "404.html"), notFoundHtml, "utf8");
  } finally {
    await rm(prerenderTempDir, { recursive: true, force: true });
  }
}

main().catch((error) => {
  console.error("[prerender-seo]", error);
  process.exitCode = 1;
});
