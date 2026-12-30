import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const outDir = "C:/Users/Dersal/AppData/Local/Temp/opencode/stills";
mkdirSync(outDir, { recursive: true });
const jobs = JSON.parse((await import("node:fs")).readFileSync(process.argv[2], "utf8"));
const slugSet = [...new Set(jobs.map((j) => j.slug))];
const serveUrl = await bundle({ entryPoint: resolve(root, "src/remotion/index.ts"), publicDir: resolve(root, "public") });
for (const slug of slugSet) {
  const inputProps = { slug };
  const composition = await selectComposition({ serveUrl, id: "KorexVertical", inputProps, chromiumOptions: { gl: "angle-egl" }, logLevel: "error" });
  for (const job of jobs.filter((j) => j.slug === slug)) {
    const output = `${outDir}/${slug}-${job.frame}.png`;
    await renderStill({ composition, serveUrl, inputProps, frame: job.frame, output, chromiumOptions: { gl: "angle-egl" }, logLevel: "error" });
    console.log("OK", output);
  }
}

