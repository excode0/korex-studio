import type { CaseSeed } from "../content/types";
import { buildChapters, chapterFrames, totalFrames } from "./story";
import { cueWindows } from "./timing";
import { getSceneSpec, type CameraBehavior, type CompositionFamily } from "./director";

/**
 * Scene-level asset manifest (brief §5): untuk setiap bab dicatat jenis visual,
 * status aset (terverifikasi / placeholder eksplisit / masih generik), sumber &
 * lisensi foto, dan event bertimestamp frame global. Manifest inilah yang
 * divalidasi `scripts/qc.ts` dan diekspor ke `docs/manifests/`.
 */
export interface ManifestEvent {
  /** Frame global (0-based dari awal video). */
  frame: number;
  action: string;
  assetLabel?: string;
}

export interface ManifestCue {
  assetLabel: string;
  kind: string;
  visualType: "real-photography" | "placeholder-illustration";
  status: "verified" | "placeholder";
  sourceUrl: string;
  credit?: string;
  license?: string;
  startFrame: number;
  endFrame: number;
  chunkIndex: number;
}

export interface ChapterManifest {
  id: string;
  kind: string;
  chapter: string;
  day: number;
  dateLabel: string;
  headline: string;
  startFrame: number;
  durationFrames: number;
  timingSource: "audio" | "estimated-word-paced";
  visualType: "custom-illustration" | "motion-graphic+real-photography" | "motion-graphic-generic" | "typography-sources";
  /** true bila bab ini memakai adegan bespoke (bukan template generik). */
  bespoke: boolean;
  /** Spesifikasi AI Visual Director untuk bab ini (brief §6). */
  director: {
    objective: string;
    subject: string;
    action: string;
    emotion: string;
    composition: CompositionFamily;
    camera: CameraBehavior;
    medium: string;
    motionEvents: string[];
    transitionIn: string;
    transitionOut: string;
  };
  narrationChunks: number;
  events: ManifestEvent[];
  cues: ManifestCue[];
}

/** Registry aset §7: setiap aset punya identitas, kategori, subjek, relevansi, sumber, lisensi, status verifikasi. */
export interface AssetRegistryEntry {
  id: string;
  category: "tokoh" | "tempat" | "bukti";
  subject: string;
  relevance: string;
  imageUrl?: string;
  sourceUrl: string;
  credit?: string;
  license?: string;
  verification: "verified" | "placeholder-missing";
  aspectRatio: string;
}

export interface CaseManifest {
  slug: string;
  title: string;
  timingSource: "audio" | "estimated-word-paced";
  totalFrames: number;
  totalSeconds: number;
  chapters: ChapterManifest[];
  /** Registry semua aset kasus ini (brief §7) — placeholder ditandai eksplisit, tidak pernah disamarkan. */
  assets: AssetRegistryEntry[];
  counts: { photos: number; placeholders: number; bespokeChapters: number; genericChapters: number };
}

export function buildAssetRegistry(c: CaseSeed): AssetRegistryEntry[] {
  const mk = (kind: AssetRegistryEntry["category"], arr: Array<{ label: string; caption: string; imageUrl?: string; sourceUrl: string; credit?: string; license?: string }>) =>
    arr.map((a, i) => ({
      id: `${c.slug}:${kind}:${i}`,
      category: kind,
      subject: a.label,
      relevance: a.caption,
      imageUrl: a.imageUrl,
      sourceUrl: a.sourceUrl,
      credit: a.credit,
      license: a.license,
      verification: (a.imageUrl ? "verified" : "placeholder-missing") as AssetRegistryEntry["verification"],
      aspectRatio: a.imageUrl ? "remote-unknown" : "n/a",
    }));
  return [...mk("tokoh", c.cast), ...mk("tempat", c.places), ...mk("bukti", c.evidence)];
}

export function buildCaseManifest(c: CaseSeed, bespokeIds: ReadonlySet<string> = new Set()): CaseManifest {
  const chapters = buildChapters(c);
  let at = 0;
  let photos = 0;
  let placeholders = 0;
  const out: ChapterManifest[] = chapters.map((ch) => {
    const dur = chapterFrames(ch);
    const start = at;
    at += dur;
    const spec = getSceneSpec(c, ch);
    const bespoke = spec.bespoke || bespokeIds.has(ch.id);
    const windows = cueWindows(ch, dur);
    const cues: ManifestCue[] = windows.map((w) => {
      const a = w.cue.asset;
      const hasPhoto = Boolean(a.imageUrl);
      if (hasPhoto) photos++; else placeholders++;
      return {
        assetLabel: a.label,
        kind: a.kind,
        visualType: hasPhoto ? ("real-photography" as const) : ("placeholder-illustration" as const),
        status: hasPhoto ? ("verified" as const) : ("placeholder" as const),
        sourceUrl: a.sourceUrl ?? "",
        credit: a.credit,
        license: a.license,
        startFrame: start + w.start,
        endFrame: start + w.end,
        chunkIndex: w.cue.chunkIndex,
      };
    });
    const events: ManifestEvent[] = [
      { frame: start, action: "chapter-start" },
      ...windows.map((w) => ({
        frame: start + w.start,
        action: w.cue.asset.imageUrl ? "photo-fullscreen-in" : "placeholder-in",
        assetLabel: w.cue.asset.label,
      })),
      { frame: start + dur - 1, action: "chapter-end" },
    ];
    const visualType: ChapterManifest["visualType"] =
      ch.kind === "sources" ? "typography-sources"
      : bespoke ? "custom-illustration"
      : cues.length ? "motion-graphic+real-photography"
      : "motion-graphic-generic";
    return {
      id: ch.id, kind: ch.kind, chapter: ch.chapter, day: ch.day,
      dateLabel: ch.dateLabel, headline: ch.headline,
      startFrame: start, durationFrames: dur,
      timingSource: ch.audioDurationSec !== undefined ? "audio" : "estimated-word-paced",
      visualType, bespoke,
      director: {
        objective: spec.objective, subject: spec.subject, action: spec.action, emotion: spec.emotion,
        composition: spec.composition, camera: spec.camera, medium: spec.medium,
        motionEvents: spec.motionEvents, transitionIn: spec.transitionIn, transitionOut: spec.transitionOut,
      },
      narrationChunks: Math.max(1, ch.cues[0]?.totalChunks ?? 1),
      events, cues,
    };
  });
  return {
    slug: c.slug,
    title: c.title,
    timingSource: chapters.some((ch) => ch.audioDurationSec !== undefined) ? "audio" : "estimated-word-paced",
    totalFrames: totalFrames(c),
    totalSeconds: Math.round((totalFrames(c) / 30) * 10) / 10,
    chapters: out,
    assets: buildAssetRegistry(c),
    counts: {
      photos, placeholders,
      bespokeChapters: out.filter((x) => x.bespoke).length,
      genericChapters: out.filter((x) => !x.bespoke && x.kind !== "sources").length,
    },
  };
}
