import React from "react";
import {
  AbsoluteFill, Audio, Img, Sequence, continueRender, delayRender, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig,
} from "remotion";
import { BACKSOUND, VO_SLUGS, sfxCuesFor, sfxFile, sfxOffsetFrame, sfxVolumeFor, voFile } from "../lib/audio";
import type { CaseSeed } from "../content/types";
import type { SceneProps } from "../content/dossier-types";
import { captionChunks, chapterFrames, formatDay, type Chapter, type ChapterCue } from "../lib/story";
import { chunkIndexAt, chunkStarts, cueWindows, narrationProgress } from "../lib/timing";
import { NoirArt } from "./art/NoirArt";
import { getContentArtDirection } from "../content/themes";
import { getSceneSpec, type SceneSpec, type TransitionBehavior } from "../lib/director";
import { LAYOUTS, type ArtChrome, type FrameLayout, type HeadVariant } from "../lib/layout";
import { TOKENS } from "./art/tokens";
import { loadFont as loadManrope } from "@remotion/google-fonts/Manrope";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadDMSerif } from "@remotion/google-fonts/DMSerifDisplay";
import { loadFont as loadPlexMono } from "@remotion/google-fonts/IBMPlexMono";
import { buildChapters } from "../lib/story";

/**
 * Lazy per konten: layout per slug dimuat dinamis HANYA saat konten itu
 * dibuka — registry statis seluruh 540 layout TIDAK lagi masuk bundle awal.
 * Preview web hanya mengunduh layout slug terkait; render CLI/GitHub memuat
 * slug yang sama lewat delayRender (frame ditahan sampai layout siap).
 * Ilustrasi bespoke ArtBody memakai CONTENT_SCENES yang selalu kosong di
 * registry lama (cabang mati) — di sini selalu NoirArt seperti sebelumnya.
 */
const BESPOKE_DOSSIER_SLUGS = new Set(["angeline-bali", "asabri", "kasus-duren-tiga-sambo"]);

interface LoadedContentCtx {
  c: CaseSeed;
  scenes: Record<string, React.ComponentType<SceneProps>> | undefined;
  bespoke: boolean;
}

async function loadContentCtx(slug: string, caseSeed?: CaseSeed): Promise<LoadedContentCtx> {
  const c = caseSeed ?? (await import("../content/cases")).ALL_CASES.find((x) => x.slug === slug)
    ?? (await import("../content/cases")).ALL_CASES[0];
  const channel = c.channel ?? "timenull";
  if (BESPOKE_DOSSIER_SLUGS.has(c.slug)) {
    const mod = await import(`../content/timenull/${c.slug}/component`);
    return { c, scenes: mod.DOSSIER_SCENES as Record<string, React.ComponentType<SceneProps>>, bespoke: true };
  }
  const mod = channel === "korex"
    ? await import(`../content/korex/${c.slug}/layout`)
    : channel === "excode"
      ? await import(`../content/excode/${c.slug}/layout`)
      : await import(`../content/timenull/${c.slug}/layout`);
  return { c, scenes: mod.makeScenes(c), bespoke: false };
}

/**
 * Font produksi korex dimuat di sini — jalur render CLI & Player sama-sama lewat berkas ini.
 * next/font di layout.tsx hanya berlaku untuk halaman web.
 */
const manrope = loadManrope("normal", { weights: ["700", "800"] });
const inter = loadInter("normal", { weights: ["400", "600"] });
const dmSerif = loadDMSerif("normal", { weights: ["400"] });
const dmSerifItalic = loadDMSerif("italic", { weights: ["400"] });
const plexMono = loadPlexMono("normal", { weights: ["500", "700"] });

const DISPLAY = `"${manrope.fontFamily}", Manrope, "Arial Narrow", sans-serif`;
const BODY = `"${inter.fontFamily}", Inter, sans-serif`;
const SERIF = `"${dmSerif.fontFamily}", "DM Serif Display", Georgia, serif`;
const SERIF_ITALIC = `"${dmSerifItalic.fontFamily}", "DM Serif Display", Georgia, serif`;
const MONO = `"${plexMono.fontFamily}", "IBM Plex Mono", monospace`;
void SERIF_ITALIC;

const C = TOKENS.color;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/* ---------- util ---------- */

function Highlighted({ text, highlights, onPaper = false }: { text: string; highlights: string[]; onPaper?: boolean }) {
  let parts: React.ReactNode[] = [text];
  for (const h of highlights) {
    if (!h) continue;
    const next: React.ReactNode[] = [];
    for (const p of parts) {
      if (typeof p !== "string") { next.push(p); continue; }
      const re = new RegExp(`(${h.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
      p.split(re).forEach((segText, i) => {
        next.push(i % 2 === 1 ? (
          <span key={next.length} style={{
            color: onPaper ? C.crimson : C.gold,
            boxShadow: `inset 0 -0.16em ${onPaper ? C.gold : C.crimson}`,
          }}>{segText}</span>
        ) : segText);
      });
    }
    parts = next;
  }
  return <>{parts}</>;
}

/* ---------- HUD bab ---------- */
function Hud({ chapter, day, dayLabel, index, total }: {
  chapter: Chapter; day: number; dayLabel: string; index: number; total: number;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const slide = spring({ frame, fps, config: { damping: 18, stiffness: 160 } });
  return (
    <>
      <div style={{ position: "absolute", top: 30, left: 44, right: 44, display: "flex", gap: 8, zIndex: 40 }}>
        {Array.from({ length: total }).map((_, i) => (
          <div key={i} style={{
            flex: 1, height: 6,
            background: i < index ? C.ivory : i === index ? C.crimson : "rgba(244,240,232,0.24)",
          }} />
        ))}
      </div>
      <div style={{
        position: "absolute", top: 72, left: 44, zIndex: 40, maxWidth: 620,
        transform: `translateX(${(1 - slide) * -36}px)`, opacity: slide,
        background: C.crimson, color: C.white, fontFamily: DISPLAY, fontWeight: 800,
        fontSize: chapter.chapter.length > 18 ? 30 : 36, lineHeight: 1.05,
        padding: "9px 20px", letterSpacing: "0.06em",
      }}>
        {chapter.chapter}
      </div>
      <div style={{
        position: "absolute", top: 72, right: 44, zIndex: 40, display: "flex", alignItems: "baseline", gap: 10,
        background: "rgba(8,11,15,0.88)", border: `2px solid ${C.line}`, padding: "8px 16px",
      }}>
        <span style={{ fontFamily: MONO, fontWeight: 500, fontSize: 20, letterSpacing: "0.12em", color: C.slate }}>
          {dayLabel.split("SEJAK")[0].trim() || "HARI KE"}
        </span>
        <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 46, lineHeight: 1, color: day < 0 ? C.crimson : C.gold, fontVariantNumeric: "tabular-nums" }}>
          {formatDay(day)}
        </span>
      </div>
    </>
  );
}

/* ---------- Caption ---------- */
function CaptionBar({ chapter, durationFrames, bottom = 88, left = 44 }: { chapter: Chapter; durationFrames: number; bottom?: number; left?: number }) {
  const frame = useCurrentFrame();
  const chunks = React.useMemo(() => captionChunks(chapter.lines), [chapter]);
  const starts = React.useMemo(() => chunkStarts(chapter.lines, durationFrames), [chapter, durationFrames]);
  const idx = chunkIndexAt(chapter.lines, durationFrames, frame);
  const local = frame - (starts[idx] ?? 0);
  const fadeIn = interpolate(local, [0, 6], [0.4, 1], clamp);
  // pop-in per chunk: sedikit membesar + naik saat kalimat berganti (energi sosial-media)
  const pop = interpolate(local, [0, 9], [0.93, 1], clamp);
  const popY = interpolate(local, [0, 9], [12, 0], clamp);
  const text = chunks[idx] ?? "";
  const hs = chapter.highlight.length ? chapter.highlight
    : [...new Set(text.match(/\d[\d.,]*/g) ?? [])];
  const size = text.length > 42 ? TOKENS.type.caption.min : text.length > 28 ? TOKENS.type.caption.mid : TOKENS.type.caption.max;
  return (
    <div style={{
      position: "absolute", left, right: 44, bottom, zIndex: 35, textAlign: "center", opacity: fadeIn,
    }}>
      <div style={{
        display: "inline-block", fontFamily: DISPLAY, fontWeight: TOKENS.type.caption.weight,
        fontSize: size, lineHeight: TOKENS.type.caption.lineHeight,
        textTransform: "uppercase", color: C.white, letterSpacing: "0.015em",
        background: "rgba(8,11,15,0.9)", padding: "12px 26px 14px",
        borderTop: `3px solid ${C.gold}`, maxWidth: 980,
        textShadow: "0 3px 0 rgba(0,0,0,0.65)",
        transform: `scale(${pop}) translateY(${popY}px)`,
      }}>
        <Highlighted text={text} highlights={hs} />
      </div>
    </div>
  );
}

/* ---------- Headline per keluarga komposisi ---------- */
function HeadBlock({ chapter, variant }: { chapter: Chapter; variant: HeadVariant }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - 6, fps, config: { damping: 20, stiffness: 120 } });
  const enter = { transform: `translateY(${(1 - p) * 26}px)`, opacity: p } as const;

  const dateChip = (
    <div style={{
      display: "inline-block", background: C.gold, color: C.ink, fontFamily: MONO, fontWeight: 700,
      fontSize: 26, padding: "5px 16px", letterSpacing: "0.05em", marginBottom: 14,
    }}>
      {chapter.dateLabel}
    </div>
  );
  const headline = (size: number, align: "left" | "center") => (
    <div style={{
      fontFamily: DISPLAY, fontWeight: TOKENS.type.headline.weight, fontSize: size,
      lineHeight: TOKENS.type.headline.lineHeight, color: C.white, textAlign: align,
      maxWidth: 960, letterSpacing: "-0.005em",
    }}>
      <Highlighted text={chapter.headline} highlights={chapter.highlight} />
    </div>
  );

  if (variant === "rail") {
    return (
      <div style={{
        position: "absolute", left: 0, top: 150, bottom: 0, width: 372, zIndex: 31,
        background: "rgba(16,19,27,0.97)", borderRight: `2px solid ${C.line}`,
        borderLeft: `10px solid ${C.crimson}`,
        padding: "56px 34px 40px 34px", ...enter,
      }}>
        <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 20, letterSpacing: "0.26em", color: C.teal, marginBottom: 52 }}>
          BUKTI &amp; FAKTA
        </div>
        {dateChip}
        <div style={{
          fontFamily: DISPLAY, fontWeight: TOKENS.type.railHeadline.weight,
          fontSize: chapter.headline.length > 40 ? TOKENS.type.railHeadline.min : TOKENS.type.railHeadline.max,
          lineHeight: TOKENS.type.railHeadline.lineHeight, color: C.white,
        }}>
          <Highlighted text={chapter.headline} highlights={chapter.highlight} />
        </div>
        <div style={{ marginTop: 28, height: 4, width: 74, background: C.crimson }} />
        <div style={{ marginTop: 18, fontFamily: MONO, fontSize: 19, lineHeight: 1.5, color: C.slate, letterSpacing: "0.04em" }}>
          {chapter.chapter}
        </div>
      </div>
    );
  }
  if (variant === "lower") {
    return (
      <div style={{ position: "absolute", left: 44, right: 90, bottom: 400, zIndex: 31, ...enter }}>
        <div style={{
          display: "inline-block", background: "rgba(8,11,15,0.88)",
          borderLeft: `8px solid ${C.crimson}`, padding: "20px 26px 24px",
        }}>
          {dateChip}
          {headline(chapter.headline.length > 42 ? 74 : chapter.headline.length > 28 ? 84 : 92, "left")}
        </div>
      </div>
    );
  }
  if (variant === "centered") {
    return (
      <div style={{ position: "absolute", top: 232, left: 64, right: 64, zIndex: 31, textAlign: "center", ...enter }}>
        {dateChip}
        {headline(chapter.headline.length > 34 ? 82 : 96, "center")}
        <div style={{ display: "inline-block", marginTop: 18, width: 150, height: 4, background: C.gold }} />
      </div>
    );
  }
  return (
    <div style={{ position: "absolute", top: 224, left: 44, right: 44, zIndex: 31, ...enter }}>
      {dateChip}
      {headline(chapter.headline.length > 52 ? 74 : chapter.headline.length > 34 ? 84 : 94, "left")}
    </div>
  );
}

/* ---------- kamera sinematik (deterministik, per spec direktur) ---------- */
function cameraStyle(camera: SceneSpec["camera"], frame: number, dur: number): React.CSSProperties {
  if (camera === "slow-push") {
    const s = interpolate(frame, [0, dur], [1, TOKENS.motion.camera.pushEmotional], clamp);
    return { transform: `scale(${s})`, transformOrigin: "50% 50%" };
  }
  if (camera === "pan") {
    const x = interpolate(frame, [0, dur], [-TOKENS.motion.camera.pan, TOKENS.motion.camera.pan], clamp);
    return { transform: `translateX(${x}px)` };
  }
  return {};
}

/* ---------- art + chrome panggung ---------- */
function ArtBody({ chapter, slug: _slug, crop, fit = "slice", progress, frame }: {
  chapter: Chapter; slug: string; crop: string; fit?: "slice" | "meet"; progress: number; frame: number;
}) {
  // CONTENT_SCENES registry lama permanen kosong (cabang bespoke art mati);
  // perilaku identik: selalu NoirArt.
  return <NoirArt kind={chapter.art} progress={progress} frame={frame} crop={crop} fit={fit} />;
}

function ChromeTicks({ color }: { color: string }) {
  const t = TOKENS.stage.tick;
  const common = { position: "absolute", width: t, height: t, borderColor: color, borderStyle: "solid", borderWidth: 0 } as const;
  return (
    <>
      <div style={{ ...common, left: -2, top: -2, borderLeftWidth: 3, borderTopWidth: 3 }} />
      <div style={{ ...common, right: -2, top: -2, borderRightWidth: 3, borderTopWidth: 3 }} />
      <div style={{ ...common, left: -2, bottom: -2, borderLeftWidth: 3, borderBottomWidth: 3 }} />
      <div style={{ ...common, right: -2, bottom: -2, borderRightWidth: 3, borderBottomWidth: 3 }} />
    </>
  );
}

function StageLabel({ text, color = C.gold }: { text: string; color?: string }) {
  return (
    <div style={{
      position: "absolute", left: 2, top: 10, zIndex: 3,
      background: "rgba(8,11,15,0.86)", color,
      fontFamily: MONO, fontWeight: 700, fontSize: 17, letterSpacing: "0.1em",
      padding: "5px 10px",
    }}>
      {text}
    </div>
  );
}

function ArtStage({ layout, chapter, slug, progress, frame, dur, spec }: {
  layout: FrameLayout; chapter: Chapter; slug: string; progress: number; frame: number; dur: number; spec: SceneSpec & { bespoke: boolean };
}) {
  const { art, chrome } = layout;
  const cam = cameraStyle(spec.camera, frame, dur);
  const mediaTag = `${layout.mediaTag} · BUKAN FOTOGRAFI`;

  const artSvg = (crop: string) => (
    <div style={{ position: "absolute", inset: 0, ...cam }}>
      <ArtBody chapter={chapter} slug={slug} crop={crop} fit={art.fit} progress={progress} frame={frame} />
    </div>
  );

  if (chrome === "paper" || chrome === "plate") {
    const pad = chrome === "paper" ? 18 : 22;
    const footer = chrome === "plate" ? 50 : 0;
    return (
      <div style={{
        position: "absolute", left: art.x, top: art.y, width: art.w, height: art.h, zIndex: 20,
        background: C.ivory, padding: `${pad}px ${pad}px ${pad + footer}px`,
        transform: chrome === "paper" ? "rotate(-1.1deg)" : undefined,
        boxShadow: `16px 16px 0 ${C.inkDeep}`, boxSizing: "border-box",
      }}>
        <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", background: C.inkStage }}>
          {artSvg(art.crop)}
        </div>
        {chrome === "paper" && (
          <>
            <div style={{ position: "absolute", left: -18, top: 18, width: 96, height: 26, background: C.gold, transform: "rotate(-38deg)", opacity: 0.92 }} />
            <div style={{ position: "absolute", right: -18, top: 18, width: 96, height: 26, background: C.gold, transform: "rotate(38deg)", opacity: 0.92 }} />
            <div style={{
              position: "absolute", left: pad, bottom: 10, fontFamily: MONO, fontWeight: 700,
              fontSize: 18, letterSpacing: "0.14em", color: C.ink,
            }}>
              {chapter.chapter} · {chapter.dateLabel}
            </div>
          </>
        )}
        {chrome === "plate" && (
          <div style={{
            position: "absolute", left: pad, right: pad, bottom: 14, display: "flex",
            justifyContent: "space-between", fontFamily: MONO, fontWeight: 700,
            fontSize: 18, letterSpacing: "0.08em", color: C.ink,
          }}>
            <span>PLATE 01 · {layout.mediaTag}</span>
            <span>{chapter.dateLabel}</span>
          </div>
        )}
        <StageLabel text={mediaTag} color={C.ivory} />
      </div>
    );
  }

  if (chrome === "screen") {
    return (
      <div style={{
        position: "absolute", left: art.x, top: art.y, width: art.w, height: art.h, zIndex: 20,
        background: C.panel2, border: `4px solid ${C.surface}`, boxSizing: "border-box",
        boxShadow: `14px 14px 0 ${C.inkDeep}`,
      }}>
        <div style={{
          height: 46, display: "flex", alignItems: "center", gap: 10, padding: "0 16px",
          background: C.panel, borderBottom: `2px solid ${C.line}`,
        }}>
          <span style={{ width: 12, height: 12, background: C.crimson }} />
          <span style={{ width: 12, height: 12, background: C.gold }} />
          <span style={{ width: 12, height: 12, background: C.teal }} />
          <span style={{ marginLeft: 12, fontFamily: MONO, fontWeight: 700, fontSize: 18, letterSpacing: "0.1em", color: C.slate }}>
            {layout.mediaTag} · {chapter.chapter}
          </span>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 46, bottom: 0, overflow: "hidden", background: C.inkStage }}>
          {artSvg(art.crop)}
          {[0.28, 0.52, 0.74].map((t) => (
            <div key={t} style={{ position: "absolute", left: 0, right: 0, top: `${t * 100}%`, height: 1, background: "rgba(244,240,232,0.08)" }} />
          ))}
          <StageLabel text={mediaTag} color={C.teal} />
        </div>
      </div>
    );
  }

  return (
    <div style={{
      position: "absolute", left: art.x, top: art.y, width: art.w, height: art.h, zIndex: 20,
      overflow: "hidden", background: C.inkStage, boxSizing: "border-box",
      border: chrome === "frame" ? `2px solid ${C.line}` : chrome === "blueprint" ? `2px solid ${C.teal}` : undefined,
    }}>
      {artSvg(art.crop)}
      {chrome === "frame" && <ChromeTicks color={C.gold} />}
      {chrome === "blueprint" && <ChromeTicks color={C.teal} />}
      {chrome !== "none" && (
        <StageLabel
          text={chrome === "blueprint" ? `${layout.mediaTag} · FIG. 01` : mediaTag}
          color={chrome === "blueprint" ? C.teal : C.gold}
        />
      )}
      {chrome === "none" && (
        <div style={{
          position: "absolute", left: 18, bottom: 14, zIndex: 3, background: "rgba(8,11,15,0.82)",
          color: C.ivory, fontFamily: MONO, fontWeight: 700, fontSize: 17, letterSpacing: "0.1em", padding: "5px 10px",
        }}>
          {mediaTag}
        </div>
      )}
    </div>
  );
}

function BlueprintBackdrop() {
  const lines: React.ReactNode[] = [];
  for (let x = 0; x <= 1080; x += 60) {
    lines.push(<line key={`v${x}`} x1={x} y1={150} x2={x} y2={1920} stroke={C.line} strokeWidth={1} opacity={0.22} />);
  }
  for (let y = 180; y <= 1920; y += 60) {
    lines.push(<line key={`h${y}`} x1={0} y1={y} x2={1080} y2={y} stroke={C.line} strokeWidth={1} opacity={0.22} />);
  }
  return (
    <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }} aria-hidden>
      {lines}
      <circle cx="540" cy="1010" r="420" fill="none" stroke={C.teal} strokeWidth={2} opacity={0.16} />
    </svg>
  );
}

/** URL gambar cue: http dipakai apa adanya; path lokal /assets/... lewat staticFile. */
function imgSrc(u: string): string {
  return u.startsWith("http") ? u : staticFile(u.replace(/^\//, ""));
}

/* ---------- momen cue: foto arsip NYATA full-screen; placeholder jadi kartu ringkas ---------- */
function PhotoMoment({ cue, frame, start, end }: { cue: ChapterCue; frame: number; start: number; end: number }) {
  const a = cue.asset;
  const enterP = interpolate(frame - start, [0, 18], [0, 1], clamp);
  const exitP = interpolate(frame, [end - 16, end], [1, 0], clamp);
  const vis = Math.min(enterP, exitP);
  if (vis <= 0.01) return null;
  const zoom = interpolate(frame - start, [0, Math.max(1, end - start)], [1.02, 1.08], { extrapolateRight: "clamp" });
  const kindLabel = a.kind === "tokoh" ? (a.role ?? "TOKOH") : a.kind === "tempat" ? "TEMPAT NYATA" : "BUKTI / DOKUMEN";

  if (!a.imageUrl) {
    // Placeholder TIDAK menutupi ilustrasi: kartu identitas ringkas di atas caption, dilabeli jelas.
    const initials = a.label.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
    return (
      <div style={{
        position: "absolute", left: 44, right: 44, bottom: 286, zIndex: 29, opacity: vis,
        transform: `translateY(${(1 - enterP) * 14}px)`,
        background: "rgba(8,11,15,0.94)", border: `2px solid ${C.line}`,
        borderLeft: `10px solid ${a.color || C.gold}`, display: "flex", alignItems: "center", gap: 18,
        padding: "12px 18px", boxSizing: "border-box",
      }}>
        <div style={{
          width: 82, height: 82, flex: "none", background: C.surface, color: a.color || C.gold,
          display: "grid", placeItems: "center", fontFamily: DISPLAY, fontWeight: 800, fontSize: 34, letterSpacing: "0.04em",
        }}>
          {initials}
        </div>
        <div style={{ minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ background: C.crimson, color: C.white, fontFamily: MONO, fontWeight: 700, fontSize: 16, letterSpacing: "0.1em", padding: "3px 8px" }}>
              ILUSTRASI
            </span>
            <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 17, letterSpacing: "0.08em", color: a.color || C.gold }}>
              {kindLabel}
            </span>
          </div>
          <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 34, lineHeight: 1.08, color: C.white, textTransform: "uppercase", marginTop: 5, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
            {a.label}
          </div>
          <div style={{ fontFamily: BODY, fontWeight: 400, fontSize: 18, color: C.slate, marginTop: 3, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
            Foto arsip berlisensi belum tersedia — kartu ini bukan fotografi.
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 33, opacity: vis }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${zoom})` }}>
        <Img
          src={imgSrc(a.imageUrl)}
          style={{
            width: "100%", height: "100%", objectFit: "cover",
            objectPosition: a.kind === "tokoh" ? "center 22%" : "center 50%",
            filter: "grayscale(1) contrast(1.12) brightness(0.82) sepia(0.18)",
          }}
        />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 196, background: "rgba(8,11,15,0.72)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, background: "rgba(8,11,15,0.95)", borderTop: `8px solid ${a.color || C.gold}`, padding: "18px 44px 28px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ background: C.crimson, color: C.white, fontFamily: MONO, fontWeight: 700, fontSize: 18, letterSpacing: "0.12em", padding: "4px 10px" }}>
            FOTO ARSIP NYATA
          </span>
          <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 18, letterSpacing: "0.14em", color: a.color || C.gold }}>
            {kindLabel}
          </span>
        </div>
        <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 52, lineHeight: 1.0, color: C.white, textTransform: "uppercase", marginTop: 8 }}>
          {a.label}
        </div>
        <div style={{ fontFamily: BODY, fontWeight: 400, fontSize: 20, lineHeight: 1.4, color: C.ice, marginTop: 6, maxWidth: 960, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
          {a.caption}
        </div>
        <div style={{ fontFamily: MONO, fontWeight: 500, fontSize: 16, color: C.slate, marginTop: 8, letterSpacing: "0.02em" }}>
          Foto: {a.credit ?? "Wikimedia Commons"}{a.license ? ` · ${a.license}` : ""}
        </div>
      </div>
    </div>
  );
}

function CueLayer({ chapter, dur }: { chapter: Chapter; dur: number }) {
  const frame = useCurrentFrame();
  if (!chapter.cues.length) return null;
  const windows = cueWindows(chapter, dur);
  const active = windows.filter((w) => frame >= w.start && frame <= w.end);
  return (
    <>
      {active.map(({ cue, start, end }, i) => (
        <PhotoMoment key={cue.asset.label + i} cue={cue} frame={frame} start={start} end={end} />
      ))}
    </>
  );
}

/* ---------- PILOT Bab 1 Sambo: foto kontekstual per kalimat (bukan sisipan generik) ----------
 * Kalimat 1 "di Magelang."  → foto tempat TUMBUH dari pin ilustrasi lalu menyusut kembali ke pin (match-cut).
 * Kalimat 2 klaim vs pengadilan → kartu split di DALAM adegan: kiri klaim (potret kecil berlabel atribusi),
 *   kanan putusan + stempel "TIDAK TERBUKTI" menghantam tepat saat kalimat pengadilan dibacakan.
 * Kalimat 3 perjalanan pulang → TANPA foto; penekanan "Yosua ikut" hidup di ilustrasi mobil (AdeganMagelang).
 * Timing diikat ke chunkStarts kalimatnya sendiri, bukan jendela cue otomatis. */
function Bab1CueLayer({ chapter, dur }: { chapter: Chapter; dur: number }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = chunkStarts(chapter.lines, dur);
  // Indeks chunk dicari dari TEKS kalimatnya (tahan terhadap perubahan redaksi naskah)
  const chunks = captionChunks(chapter.lines);
  const idxOf = (re: RegExp, fallback: number) => {
    const i = chunks.findIndex((t) => re.test(t));
    return i >= 0 ? i : fallback;
  };
  const iMagelang = idxOf(/Magelang/, 1);
  const iClaim = idxOf(/Menurut Putri/, 2);
  const iCourt = idxOf(/Pengadilan/, 4);
  const iJourney = idxOf(/Esoknya/, 6);
  const sm = (v: number, a: number, b: number) => {
    const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };
  const magelang = chapter.cues.find((c) => c.asset.kind === "tempat")?.asset;
  const putri = chapter.cues.find((c) => /Putri/.test(c.asset.label))?.asset;
  const yosua = chapter.cues.find((c) => /Yosua/.test(c.asset.label))?.asset;

  const pinIn = sm(frame, s[iMagelang] - 13, s[iMagelang] + 13);
  const pinOut = sm(frame, s[iClaim] - 2, s[iClaim] + 22);
  const pinF = pinIn * (1 - pinOut);
  const claimIn = sm(frame, s[iClaim] + 12, s[iClaim] + 38);
  const courtOn = sm(frame, s[iCourt] - 7, s[iCourt] + 19);
  const claimOut = sm(frame, s[iJourney] - 20, s[iJourney] + 2);
  const claimVis = claimIn * (1 - claimOut);
  const stampP = spring({ frame: frame - (s[iCourt] + 8), fps, config: { damping: 13, stiffness: 210 } });

  const portrait = (a: typeof putri, name: string) => (
    <div style={{ textAlign: "center", width: 118 }}>
      {a?.imageUrl ? (
        <Img src={imgSrc(a.imageUrl)} style={{
          width: 96, height: 96, borderRadius: "50%", objectFit: "cover", objectPosition: "center 20%",
          border: `3px solid ${C.line}`, filter: "grayscale(0.4) contrast(1.05)",
        }} />
      ) : (
        <div style={{
          width: 96, height: 96, borderRadius: "50%", background: C.surface, color: C.gold,
          display: "grid", placeItems: "center", fontFamily: DISPLAY, fontWeight: 800, fontSize: 30, margin: "0 auto",
        }}>
          {name.split(/\s+/).slice(0, 2).map((w) => w[0]).join("")}
        </div>
      )}
      <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 19, color: C.ivory, marginTop: 8, letterSpacing: "0.06em" }}>{name.toUpperCase()}</div>
      <div style={{ fontFamily: MONO, fontSize: 13, color: C.slate, marginTop: 2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
        {a?.imageUrl ? (a.credit ?? "") : "ilustrasi"}
      </div>
    </div>
  );

  return (
    <>
      {/* 1) foto Magelang tumbuh dari pin (273,1413 pada kanvas) lalu kembali ke pin */}
      {magelang?.imageUrl && pinF > 0.01 && (
        <div style={{
          position: "absolute", left: 56, top: 1090, width: 668, height: 420, zIndex: 32,
          transformOrigin: "32% 77%",
          transform: `scale(${0.07 + 0.93 * pinF})`,
          opacity: Math.min(1, pinF * 1.5),
          border: `4px solid ${C.gold}`, background: C.inkDeep,
          boxShadow: "18px 18px 0 rgba(5,7,10,0.55)",
        }}>
          <Img src={imgSrc(magelang.imageUrl)} style={{
            width: "100%", height: 300, objectFit: "cover", objectPosition: "center 28%", display: "block",
            filter: "grayscale(0.85) contrast(1.1) brightness(0.9) sepia(0.15)",
          }} />
          <div style={{ padding: "12px 20px 14px", background: "rgba(8,11,15,0.96)" }}>
            <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 34, color: C.white, letterSpacing: "0.08em" }}>
              MAGELANG <span style={{ color: C.gold, fontFamily: MONO, fontSize: 22, fontWeight: 700 }}>· 7 JULI 2022</span>
            </div>
            <div style={{ fontFamily: BODY, fontSize: 18, lineHeight: 1.35, color: C.ice, marginTop: 4, display: "-webkit-box", WebkitLineClamp: 1, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
              {magelang.caption}
            </div>
            <div style={{ fontFamily: MONO, fontSize: 14, color: C.slate, marginTop: 5 }}>
              Foto: {magelang.credit ?? "Wikimedia Commons"}{magelang.license ? ` · ${magelang.license}` : ""} — FOTO ARSIP NYATA
            </div>
          </div>
        </div>
      )}

      {/* 2) kartu klaim vs pengadilan di dalam adegan */}
      {claimVis > 0.01 && (
        <div style={{
          position: "absolute", left: 70, right: 70, top: 830, zIndex: 32,
          opacity: claimVis,
          transform: `translateY(${(1 - claimIn) * 26 + claimOut * 20}px) scale(${0.97 + 0.03 * claimIn})`,
          background: "rgba(8,11,15,0.97)", border: `2px solid ${C.line}`, borderTop: `8px solid ${C.gold}`,
          boxShadow: "16px 16px 0 rgba(5,7,10,0.5)",
        }}>
          <div style={{ display: "flex" }}>
            {/* kiri: klaim */}
            <div style={{ flex: 1, padding: "22px 28px 20px", opacity: 1 - 0.28 * courtOn }}>
              <span style={{ background: C.crimson, color: C.white, fontFamily: MONO, fontWeight: 700, fontSize: 19, letterSpacing: "0.12em", padding: "4px 12px" }}>
                KLAIM — MENURUT PUTRI
              </span>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 10, marginTop: 20 }}>
                {portrait(putri, "Putri")}
                <div style={{ fontSize: 44, color: C.gold, fontWeight: 800, paddingTop: 22 }}>→</div>
                {portrait(yosua, "Yosua")}
              </div>
              <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 39, lineHeight: 1.25, color: C.white, marginTop: 14 }}>
                “Yosua melecehkannya.”
              </div>
              <div style={{ fontFamily: MONO, fontSize: 16, color: C.slate, marginTop: 8 }}>— pernyataan Putri Candrawathi</div>
            </div>
            {/* kanan: putusan */}
            <div style={{
              flex: 1, padding: "22px 28px 20px", borderLeft: `2px solid ${C.line}`, position: "relative",
              opacity: 0.42 + 0.58 * courtOn, background: courtOn > 0.5 ? "rgba(72,185,167,0.07)" : "transparent",
            }}>
              <span style={{ background: C.teal, color: C.inkDeep, fontFamily: MONO, fontWeight: 700, fontSize: 19, letterSpacing: "0.12em", padding: "4px 12px" }}>
                PENGADILAN
              </span>
              <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 46, lineHeight: 1.12, color: C.white, marginTop: 22 }}>
                Klaim itu tidak dapat dibuktikan menurut hukum.
              </div>
              <div style={{ fontFamily: BODY, fontSize: 20, lineHeight: 1.45, color: C.ice, marginTop: 12 }}>
                Klaim dicatat sebagai klaim — bukan fakta yang terbukti.
              </div>
              <div style={{
                position: "absolute", right: 26, bottom: 22,
                transform: `rotate(-8deg) scale(${0.7 + stampP * 0.3})`, opacity: stampP,
                border: `5px solid ${C.crimson}`, color: C.crimson, background: "rgba(8,11,15,0.85)",
                fontFamily: MONO, fontWeight: 700, fontSize: 30, padding: "3px 14px", letterSpacing: "0.08em",
              }}>
                TIDAK TERBUKTI
              </div>
            </div>
          </div>
          <div style={{ borderTop: `1px solid ${C.line}`, padding: "8px 28px 12px", fontFamily: MONO, fontSize: 14, color: C.slate }}>
            Potret kecil: {putri?.credit ?? "arsip"} · {yosua?.credit ?? "arsip"} — tampil sebagai identifikasi klaim, bukan sebagai bukti.
          </div>
        </div>
      )}
    </>
  );
}

/** 0..1 — caption naik perlahan saat foto nyata aktif, lalu turun lagi (tanpa lompatan). */
function photoLift(chapter: Chapter, dur: number, frame: number): number {
  let lift = 0;
  for (const w of cueWindows(chapter, dur)) {
    if (!w.cue.asset.imageUrl) continue;
    if (frame < w.start - 6 || frame > w.end + 6) continue;
    const up = interpolate(frame, [w.start - 6, w.start + 16], [0, 1], clamp);
    const down = interpolate(frame, [w.end - 14, w.end + 6], [1, 0], clamp);
    lift = Math.max(lift, Math.min(up, down));
  }
  return lift;
}

/* ---------- scene kronologi / setelahnya ---------- */
function IllustratedScene({ chapter, slug, spec }: { chapter: Chapter; slug: string; spec: SceneSpec & { bespoke: boolean } }) {
  const frame = useCurrentFrame();
  const dur = chapterFrames(chapter);
  const progress = narrationProgress(chapter.lines, dur, frame);
  const layout = LAYOUTS[spec.composition];
  // PILOT: Sambo bab-1 memakai cue kontekstual per kalimat; caption tidak diangkat (kartu berada di dalam stage)
  const pilotBab1 = slug === "kasus-duren-tiga-sambo" && chapter.id === "bab-1";
  const lift = pilotBab1 ? 0 : photoLift(chapter, dur, frame);
  return (
    <AbsoluteFill style={{ background: C.ink }}>
      {layout.backdrop === "blueprint" && <BlueprintBackdrop />}
      <ArtStage layout={layout} chapter={chapter} slug={slug} progress={progress} frame={frame} dur={dur} spec={spec} />
      <HeadBlock chapter={chapter} variant={layout.head} />
      {pilotBab1 ? <Bab1CueLayer chapter={chapter} dur={dur} /> : <CueLayer chapter={chapter} dur={dur} />}
      <CaptionBar
        chapter={chapter} durationFrames={dur}
        left={layout.head === "rail" ? 404 : 44}
        bottom={84 + lift * 288}
      />
    </AbsoluteFill>
  );
}

function VerdictScene({ chapter, slug, spec }: { chapter: Chapter; slug: string; spec: SceneSpec & { bespoke: boolean } }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, frame - 24), fps, config: { damping: 14, stiffness: 180 } });
  return (
    <AbsoluteFill>
      <IllustratedScene chapter={chapter} slug={slug} spec={spec} />
      <div style={{
        position: "absolute", right: 44, top: 152, zIndex: 36,
        transform: `rotate(-5deg) scale(${0.7 + p * 0.3})`, opacity: p,
      }}>
        <div style={{
          border: `6px solid ${C.crimson}`, color: C.crimson, background: "rgba(8,11,15,0.8)",
          fontFamily: MONO, fontWeight: 700, fontSize: 40, padding: "4px 18px", letterSpacing: "0.1em",
        }}>
          PUTUSAN
        </div>
      </div>
    </AbsoluteFill>
  );
}

/* ---------- scene SUMBER (WAJIB terakhir) ---------- */
function SourcesScene({ c, chapter }: { c: CaseSeed; chapter: Chapter }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fade = interpolate(frame, [0, 16], [0, 1], clamp);
  const list = c.sources.slice(0, 5);
  return (
    <AbsoluteFill style={{ background: C.inkDeep, opacity: fade }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(8,11,15,0.96)", zIndex: 10 }} />
      <div style={{ position: "absolute", top: 196, left: 48, right: 48, zIndex: 20 }}>
        <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: "0.26em", color: C.gold }}>
          SUMBER BACAAN
        </div>
        <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 96, lineHeight: 0.98, color: C.white, marginTop: 16 }}>
          SUMBER &amp;<br />RISET
        </div>
        <div style={{ fontFamily: SERIF, fontSize: 32, lineHeight: 1.38, color: C.ice, marginTop: 20, maxWidth: 930 }}>
          Ringkasan ini disusun dari sumber-sumber berikut.
          Kalau ada yang berubah, halaman sumbernyalah yang jadi pegangan.
        </div>
      </div>
      <div style={{ position: "absolute", left: 48, right: 48, top: 690, zIndex: 20, display: "flex", flexDirection: "column", gap: 12 }}>
        {list.map((s, i) => {
          const local = Math.max(0, frame - 12 - i * 12);
          const p = spring({ frame: local, fps, config: { damping: 20, stiffness: 140 } });
          let host = "";
          try { host = new URL(s.url).hostname.replace(/^www\./, ""); } catch { host = s.publisher; }
          return (
            <div key={i} style={{
              transform: `translateX(${(1 - p) * -36}px)`, opacity: p,
              background: C.panel, borderLeft: `8px solid ${i % 2 ? C.crimson : C.gold}`, padding: "12px 20px",
            }}>
              <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 31, color: C.white, lineHeight: 1.12 }}>
                {s.publisher} — {s.label}
              </div>
              <div style={{ fontFamily: MONO, fontWeight: 500, fontSize: 20, color: C.slate, marginTop: 5, letterSpacing: "0.02em" }}>
                {host}{s.note ? ` · ${s.note}` : ""}
              </div>
            </div>
          );
        })}
        {c.sources.length > list.length && (
          <div style={{ fontFamily: BODY, fontWeight: 600, fontSize: 22, color: C.ivory, marginTop: 2 }}>
            + {c.sources.length - list.length} sumber lain di halaman kasus &amp; deskripsi.
          </div>
        )}
      </div>
      <div style={{ position: "absolute", left: 48, right: 48, bottom: 64, zIndex: 20, textAlign: "center" }}>
        <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 40, letterSpacing: "0.26em", color: C.gold }}>SUMBER</div>
        <div style={{ fontFamily: SERIF, fontSize: 26, color: "rgba(244,240,232,0.7)", marginTop: 8 }}>
          {chapter.lines[chapter.lines.length - 1]}
        </div>
      </div>
    </AbsoluteFill>
  );
}

/* ---------- transisi per spec direktur ---------- */
function blackFramesFor(t: TransitionBehavior): number {
  if (t === "fade-from-black" || t === "fade-to-black") return TOKENS.motion.fadeFrames;
  if (t === "push-through") return 16;
  if (t === "dip-to-black") return TOKENS.motion.dipFrames;
  return 0;
}

function SceneTransition({ dur, inType, outType }: { dur: number; inType: TransitionBehavior; outType: TransitionBehavior }) {
  const frame = useCurrentFrame();
  const layers: React.ReactNode[] = [];
  let key = 0;

  const black = (t: TransitionBehavior, side: "in" | "out") => {
    const n = blackFramesFor(t);
    if (!n) return;
    const o = side === "in"
      ? interpolate(frame, [0, n], [1, 0], clamp)
      : interpolate(frame, [dur - n, dur], [0, 1], clamp);
    if (o <= 0.01) return;
    layers.push(
      <AbsoluteFill key={key++} style={{ background: "#000", opacity: o, zIndex: 60, pointerEvents: "none" }} />);
    if (t === "push-through") {
      // garis emas membuka dari tengah layar — rasa "melewati momen"
      const q = side === "in" ? frame / n : (frame - (dur - n)) / n;
      const w = Math.min(1, Math.max(0, q)) * 1080;
      layers.push(
        <div key={key++} style={{
          position: "absolute", left: (1080 - w) / 2, top: 958, width: w, height: 4,
          background: C.gold, zIndex: 61, pointerEvents: "none",
        }} />);
    }
  };

  const flash = (t: TransitionBehavior, side: "in" | "out") => {
    if (t !== "flash-cut") return;
    const n = 7;
    const o = side === "in"
      ? (frame < n ? (1 - frame / n) * 0.92 : 0)
      : (frame > dur - n ? ((frame - (dur - n)) / n) * 0.92 : 0);
    if (o <= 0.01) return;
    layers.push(
      <AbsoluteFill key={key++} style={{ background: "#FFF6E0", opacity: o, zIndex: 62, pointerEvents: "none" }} />);
  };

  const wipe = (t: TransitionBehavior, side: "in" | "out") => {
    if (t !== "wipe") return;
    const n = 16;
    const start = side === "in" ? 0 : dur - n;
    if (frame < start || frame > start + n) return;
    const q = (frame - start) / n; // 0..1 sapuan
    const x = -420 + q * 1900;
    const dir = side === "in" ? 1 : -1;
    layers.push(
      <div key={key++} style={{
        position: "absolute", top: -120, bottom: -120, width: 340,
        left: dir > 0 ? x : 1080 - x - 340, transform: "skewX(-10deg)",
        background: C.crimson, zIndex: 63, pointerEvents: "none",
      }} />);
    layers.push(
      <div key={key++} style={{
        position: "absolute", top: -120, bottom: -120, width: 90,
        left: dir > 0 ? x + 356 : 1080 - x - 340 - 106, transform: "skewX(-10deg)",
        background: C.gold, zIndex: 63, pointerEvents: "none",
      }} />);
  };

  black(inType, "in"); flash(inType, "in"); wipe(inType, "in");
  black(outType, "out"); flash(outType, "out"); wipe(outType, "out");
  if (!layers.length) return null;
  return <>{layers}</>;
}

/* ---------- komposisi utama ---------- */
export function chapterDurationFrames(ch: Chapter): number {
  return chapterFrames(ch);
}

export function KorexVertical({ slug, caseSeed }: { slug: string; caseSeed?: CaseSeed }) {
  const [ctx, setCtx] = React.useState<LoadedContentCtx | null>(null);
  const [handle] = React.useState(() => delayRender("Memuat layout konten"));
  React.useEffect(() => {
    let cancelled = false;
    loadContentCtx(slug, caseSeed)
      .then((loaded) => {
        if (!cancelled) {
          setCtx(loaded);
          continueRender(handle);
        }
      })
      .catch(() => {
        if (!cancelled) continueRender(handle);
      });
    return () => {
      cancelled = true;
    };
  }, [slug, caseSeed, handle]);
  if (!ctx) return null;
  const { c, scenes: dossierScenes, bespoke: isBespokeSlug } = ctx;
  const chapters = buildChapters(c);
  const totalDur = chapters.reduce((a, ch) => a + chapterDurationFrames(ch), 0);
  const backsound = BACKSOUND[c.slug];
  const hasVo = VO_SLUGS.has(c.slug);
  let at = 0;
  return (
    <AbsoluteFill style={{ background: C.ink }}>
      {backsound && (
        <Audio
          src={staticFile(backsound.file)}
          loop
          volume={(f) => {
            const fadeIn = interpolate(f, [0, 60], [0, backsound.volume], clamp);
            const fadeOut = interpolate(f, [totalDur - 120, totalDur], [1, 0], clamp);
            return fadeIn * fadeOut;
          }}
        />
      )}
      {chapters.map((ch, i) => {
        const dur = chapterDurationFrames(ch);
        const from = at;
        at += dur;
        const spec = getSceneSpec(c, ch);
        const isLight = ch.kind === "sources";
        const dossier = dossierScenes?.[ch.id];
        const hasDossier = dossier !== undefined;
        // Konten premium generik memakai transisi profil art-direction-nya
        // (wipe/flash/push per genre); dossier bespoke Sambo dkk. tetap dip-to-black.
        const isPremium = hasDossier && !isBespokeSlug;
        const profileTransition = getContentArtDirection(c).transition;
        const inType: TransitionBehavior = i === 0 ? "fade-from-black" : isPremium ? profileTransition : hasDossier ? "dip-to-black" : spec.transitionIn;
        const outType: TransitionBehavior = i === chapters.length - 1 ? "fade-to-black" : hasDossier ? "dip-to-black" : spec.transitionOut;
        return (
          <Sequence key={ch.id} from={from} durationInFrames={dur} name={`${i + 1}. ${ch.chapter}`}>
            {dossier !== undefined ? (
              React.createElement(dossier, { chapter: ch, index: i, total: chapters.length })
            ) : isLight ? (
              <SourcesScene c={c} chapter={ch} />
            ) : ch.kind === "verdict" ? (
              <VerdictScene chapter={ch} slug={c.slug} spec={spec} />
            ) : (
              <IllustratedScene chapter={ch} slug={c.slug} spec={spec} />
            )}
            {!isLight && !dossier && <Hud chapter={ch} day={ch.day} dayLabel={c.dayCounterLabel} index={i} total={chapters.length} />}
            {hasVo && ch.id !== "sumber" && (
              <Audio src={staticFile(voFile(c.slug, ch.id))} volume={1} />
            )}
            {sfxCuesFor(c.slug, ch.id).map((name, si) => {
              const f = sfxFile(name);
              if (!f) return null;
              // Sinkron visual: SFX jatuh bersama jendela cue foto pertama di bab
              // (momen entitas disebut dalam VO), bukan frame tetap. Stamp/gavel
              // sedikit setelahnya mengikuti animasi masuk kartu foto.
              const firstCue = ch.cues.length ? cueWindows(ch, dur)[0] : undefined;
              const fromRaw = firstCue
                ? Math.max(0, firstCue.start) + si * 18 + (/gavel|stamp/.test(name.toLowerCase()) ? 12 : 0)
                : sfxOffsetFrame(name, si);
              const from = Math.max(0, Math.min(fromRaw, Math.max(0, dur - 45)));
              return (
                <Sequence key={`sfx-${name}-${si}`} from={from} durationInFrames={45}>
                  <Audio src={staticFile(f)} volume={sfxVolumeFor(c.slug, name)} />
                </Sequence>
              );
            })}
            <SceneTransition dur={dur} inType={inType} outType={outType} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
}
