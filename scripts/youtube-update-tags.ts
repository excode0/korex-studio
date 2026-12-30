import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { buildYouTubeMetadata, legacyVideoRelPath, findRenderedVideo, updateVideoTags, videoRelPath, YouTubeError } from "../src/lib/youtube";
import { getCaseBySlug } from "../src/lib/cases";

interface StateEntry {
  videoId?: string;
  url?: string;
}

async function main() {
  const argv = process.argv.slice(2);
  const dryRun = argv.includes("--dry-run");
  const onlyIdx = argv.indexOf("--only");
  const only = onlyIdx >= 0 ? argv[onlyIdx + 1] : undefined;
  if (onlyIdx >= 0 && !only) throw new YouTubeError("Nilai untuk --only tidak ada.", "INVALID_INPUT", 400);

  const statePath = resolve("out/youtube/.upload-state.json");
  const state = JSON.parse(readFileSync(statePath, "utf8")) as Record<string, StateEntry>;
  const entries = Object.entries(state)
    .filter(([slug, entry]) => Boolean(entry.videoId) && (!only || slug === only))
    .sort(([a], [b]) => a.localeCompare(b));
  if (!entries.length) {
    console.log(only ? `Slug ${only} tidak ditemukan di state.` : "Tidak ada video di state.");
    return;
  }

  let ok = 0;
  let fail = 0;
  for (let i = 0; i < entries.length; i++) {
    const [slug, entry] = entries[i];
    const found = getCaseBySlug(slug);
    const meta = buildYouTubeMetadata({ slug }, found ? (findRenderedVideo(found) ?? videoRelPath(found)) : legacyVideoRelPath(slug));
    const total = meta.tags.join(", ").length + 2 * meta.tags.length;
    if (dryRun) {
      console.log(`[${i + 1}/${entries.length}] ${slug}: ${meta.tags.length} tags, ${total} chars`);
      ok++;
      continue;
    }
    try {
      const result = await updateVideoTags(entry.videoId!, meta.tags);
      console.log(`[${i + 1}/${entries.length}] OK ${slug} (${result.videoId}) ${result.tags.length} tags, ${result.totalChars} chars`);
      ok++;
    } catch (error) {
      fail++;
      const message = error instanceof Error ? error.message : String(error);
      console.error(`[${i + 1}/${entries.length}] GAGAL ${slug}: ${message}`);
      if (error instanceof YouTubeError && ["AUTH_REQUIRED", "AUTH_FAILED", "TOKEN_INVALID"].includes(error.code)) {
        break;
      }
    }
  }
  console.log(`Selesai: ${ok} berhasil, ${fail} gagal.`);
  if (fail > 0) process.exitCode = 1;
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
