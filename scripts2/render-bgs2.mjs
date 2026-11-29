// Render every "Bg-<id>" still whose id starts with the given prefix to backgrounds2/rendered/<id>.png
// Usage: node scripts2/render-bgs2.mjs ep001
import { bundle } from "@remotion/bundler";
import { renderStill, getCompositions } from "@remotion/renderer";
import path from "node:path";
import fs from "node:fs";
const prefix = process.argv[2] ?? "";
const browserExecutable = fs.existsSync("/opt/pw-browsers/chromium") ? "/opt/pw-browsers/chromium" : undefined;
const serveUrl = await bundle({ entryPoint: path.resolve("src2/index.ts"), publicDir: path.resolve("public2") });
const comps = (await getCompositions(serveUrl, { browserExecutable })).filter((c) => c.id.startsWith(`Bg-${prefix}`));
fs.mkdirSync("backgrounds2/rendered", { recursive: true });
for (const composition of comps) {
  const output = path.resolve("backgrounds2/rendered", `${composition.id.slice(3)}.png`);
  await renderStill({ serveUrl, composition, output, imageFormat: "png", browserExecutable });
  console.log("rendered", output, Math.round(fs.statSync(output).size / 1024), "KB");
}
