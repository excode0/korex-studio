import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { ALL_CASES, channelOf } from "./cases";
import { buildChapters, chapterFrames } from "./story";
import { BACKSOUND } from "./audio";
import voDurationsData from "./vo-durations.json";

/**
 * Audit kesiapan per konten untuk halaman /readiness (server-only, baca FS).
 * "Siap" = VO lengkap semua unit, ≥1 foto subjek terpasang, nol impor rusak,
 * backsound terdaftar, durasi ≤180 dtk (pengecualian historis Sambo).
 */
export interface ReadinessRow {
  slug: string;
  channel: string;
  title: string;
  seconds: number;
  voHave: number;
  voTotal: number;
  photoItems: number;
  itemTotal: number;
  photoFiles: number;
  brokenImports: string[];
  hasBacksound: boolean;
  issues: string[];
  ready: boolean;
}

const VO_DURATIONS = (voDurationsData as { durations: Record<string, number> }).durations;
const DURATION_EXEMPT = new Set(["kasus-duren-tiga-sambo"]);

export function computeReadiness(): ReadinessRow[] {
  const root = process.cwd();
  return ALL_CASES.map((c) => {
    const channel = channelOf(c);
    const base = join(root, "src", "content", channel, c.slug);
    const issues: string[] = [];

    const voUnits = Object.keys(VO_DURATIONS).filter((k) => k.startsWith(`${c.slug}|`));
    const voHave = voUnits.filter((k) => existsSync(join(root, "public", "vo", c.slug, `${k.split("|")[1]}.mp3`))).length;
    if (voHave < voUnits.length) issues.push(`VO ${voHave}/${voUnits.length}`);

    const items = [...c.cast, ...c.places, ...c.evidence];
    const photoItems = items.filter((a) => a.imageUrl).length;
    const photosDir = join(base, "assets", "photos");
    const photoFiles = existsSync(photosDir)
      ? readdirSync(photosDir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).length
      : 0;
    if (photoFiles === 0) issues.push("foto kosong");

    const brokenImports: string[] = [];
    const compDir = join(base, "component");
    if (existsSync(compDir)) {
      for (const fn of readdirSync(compDir)) {
        if (!fn.endsWith(".tsx")) continue;
        const text = readFileSync(join(compDir, fn), "utf8");
        for (const rel of text.matchAll(/from "\.\.\/assets\/photos\/([^"]+)"/g)) {
          if (!existsSync(join(photosDir, rel[1]))) brokenImports.push(`${fn}:${rel[1]}`);
        }
      }
    }
    if (brokenImports.length) issues.push(`impor rusak ${brokenImports.length}`);

    const seconds = Math.round(buildChapters(c).reduce((a, ch) => a + chapterFrames(ch), 0) / 30);
    if (seconds > 180 && !DURATION_EXEMPT.has(c.slug)) issues.push(`durasi ${seconds}s`);

    const hasBacksound = Boolean(BACKSOUND[c.slug]);
    if (!hasBacksound) issues.push("backsound");

    return {
      slug: c.slug,
      channel,
      title: c.title,
      seconds,
      voHave,
      voTotal: voUnits.length,
      photoItems,
      itemTotal: items.length,
      photoFiles,
      brokenImports,
      hasBacksound,
      issues,
      ready: issues.length === 0,
    };
  });
}
