import { rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const distDir = path.join(projectRoot, "dist");

const removableAssets = [
  path.join(distDir, "images", "r3-design-1.png"),
  path.join(distDir, "images", "r3-design-3.png")
];

async function main() {
  await Promise.all(
    removableAssets.map((assetPath) =>
      rm(assetPath, { force: true })
    )
  );
}

main().catch((error) => {
  console.error("[cleanup-dist-assets]", error);
  process.exitCode = 1;
});
