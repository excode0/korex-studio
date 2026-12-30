import React from "react";
import {
  AbsoluteFill, Img, Video, continueRender, delayRender, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig,
} from "remotion";
import { getVideoMetadata } from "@remotion/media-utils";
import footageRegistry from "../../lib/footage-registry.json";
import { captionChunks, type Chapter } from "../../lib/story";
import { chunkIndexAt, chunkStarts } from "../../lib/timing";
import { COLOR, FONT, SAFE } from "./tokens";
import type { ArtDirection } from "./art-direction";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Primitives renderer premium generik (47 konten) — palet per kasus dari art-direction.ts. */

export function lineStarts(lines: string[], dur: number): number[] {
  return chunkStarts(lines, dur);
}

export function atWord(starts: number[], lines: string[], re: RegExp): number {
  const chunks = captionChunks(lines);
  let i = chunks.findIndex((t) => re.test(t));
  if (i < 0) {
    for (let j = 0; j < chunks.length - 1; j++) {
      if (re.test(`${chunks[j]} ${chunks[j + 1]}`)) { i = j; break; }
    }
  }
  return i >= 0 ? (starts[i] ?? 0) : 0;
}

export function Board({ children, tone = "ink", art }: { children?: React.ReactNode; tone?: "ink" | "deep"; art?: ArtDirection }) {
  const raw = React.useId();
  const gid = "bd" + raw.replace(/[^a-zA-Z0-9]/g, "");
  const kind = art?.backdrop ?? "grid";
  const bg = art ? (tone === "deep" ? art.inkDeep : art.ink) : tone === "deep" ? COLOR.inkDeep : COLOR.ink;
  const accent = art?.accent ?? COLOR.gold;
  const faint = "rgba(244,240,232,0.045)";
  return (
    <AbsoluteFill style={{ background: bg, overflow: "hidden" }}>
      <svg width="100%" height="100%" viewBox="0 0 1080 1920" preserveAspectRatio="none" style={{ position: "absolute", inset: 0 }}>
        <defs>
          {kind === "grid" && (
            <pattern id={gid} width="72" height="72" patternUnits="userSpaceOnUse">
              <path d="M72 0H0V72" fill="none" stroke={faint} strokeWidth="1" />
            </pattern>
          )}
          {kind === "board" && (
            <pattern id={gid} width="54" height="54" patternUnits="userSpaceOnUse">
              <circle cx="4" cy="4" r="1.6" fill="rgba(244,240,232,0.09)" />
              <path d="M0 54 L54 0" stroke="rgba(244,240,232,0.035)" strokeWidth="1" />
            </pattern>
          )}
          {kind === "diagonal" && (
            <pattern id={gid} width="64" height="64" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
              <rect width="64" height="64" fill="none" />
              <line x1="0" y1="0" x2="0" y2="64" stroke="rgba(244,240,232,0.055)" strokeWidth="10" />
            </pattern>
          )}
          {kind === "ledger" && (
            <pattern id={gid} width="120" height="72" patternUnits="userSpaceOnUse">
              <path d="M120 0H0V72" fill="none" stroke={faint} strokeWidth="1" />
              <line x1="60" y1="0" x2="60" y2="72" stroke="rgba(244,240,232,0.03)" strokeWidth="1" strokeDasharray="3 6" />
            </pattern>
          )}
          {kind === "scanlines" && (
            <pattern id={gid} width="72" height="9" patternUnits="userSpaceOnUse">
              <line x1="0" y1="1" x2="72" y2="1" stroke="rgba(244,240,232,0.05)" strokeWidth="1.4" />
            </pattern>
          )}
          {kind === "halftone" && (
            <pattern id={gid} width="36" height="36" patternUnits="userSpaceOnUse">
              <circle cx="6" cy="6" r="2.2" fill="rgba(244,240,232,0.07)" />
              <circle cx="24" cy="24" r="1.2" fill="rgba(244,240,232,0.05)" />
            </pattern>
          )}
          {(kind === "contour" || kind === "rings") && (
            <pattern id={gid} width="72" height="72" patternUnits="userSpaceOnUse">
              <path d="M72 0H0V72" fill="none" stroke="rgba(244,240,232,0.03)" strokeWidth="1" />
            </pattern>
          )}
        </defs>
        <rect width="1080" height="1920" fill={`url(#${gid})`} />
        {kind === "contour" && (
          <g fill="none" stroke={accent} strokeOpacity="0.09" strokeWidth="1.2">
            {[140, 230, 330, 450, 590].map((r) => <circle key={r} cx="880" cy="1500" r={r} />)}
            {[90, 160, 250].map((r) => <circle key={r} cx="120" cy="300" r={r} />)}
          </g>
        )}
        {kind === "rings" && (
          <g fill="none" stroke={accent} strokeOpacity="0.1" strokeWidth="1.2">
            {[120, 210, 310, 430, 570].map((r) => <circle key={r} cx="1080" cy="240" r={r} />)}
            {[100, 190, 300].map((r) => <circle key={r} cx="0" cy="1680" r={r} />)}
          </g>
        )}
        {kind === "board" && (
          <g stroke={art?.danger ?? COLOR.crimson} strokeOpacity="0.12" strokeWidth="1.4" fill="none">
            <path d="M-40 520 L620 140 L1120 700" />
            <path d="M1120 1420 L460 1780 L-40 1500" />
          </g>
        )}
        {kind === "grid" && (
          <g fill="none" stroke="rgba(244,240,232,0.055)" strokeWidth="1">
            <circle cx="1080" cy="0" r="420" />
            <circle cx="1080" cy="0" r="470" strokeDasharray="2 9" />
            <circle cx="0" cy="1920" r="360" />
            <circle cx="0" cy="1920" r="405" strokeDasharray="2 9" />
          </g>
        )}
        <g fill="none" stroke="rgba(244,240,232,0.055)" strokeWidth="1">
          <path d="M0 280 H1080 M0 1640 H1080" strokeDasharray="1 11" strokeOpacity="0.7" />
        </g>
        <g fill="none" stroke="rgba(244,240,232,0.28)" strokeWidth="1.4">
          <path d="M24 58 V24 H58" />
          <path d="M1022 24 H1056 V58" />
          <path d="M24 1862 V1896 H58" />
          <path d="M1022 1896 H1056 V1862" />
        </g>
        <g stroke="rgba(244,240,232,0.22)" strokeWidth="1.2">
          <path d="M1048 180 H1062 M1052 340 H1062 M1048 1500 H1062 M1052 1780 H1062" />
        </g>
      </svg>
      {children}
    </AbsoluteFill>
  );
}

export function Progress({ index, total, dur, accent = COLOR.gold }: { index: number; total: number; dur: number; accent?: string }) {
  const frame = useCurrentFrame();
  const p = (index + frame / Math.max(1, dur)) / Math.max(1, total);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 5, background: "rgba(244,240,232,0.12)", zIndex: 50 }}>
      <div style={{ width: `${Math.min(100, Math.max(0, p * 100))}%`, height: "100%", background: accent }} />
    </div>
  );
}

export function Meta({ left, right, sub, accent = COLOR.gold }: { left: string; right: string; sub?: string; accent?: string }) {
  return (
    <div style={{
      position: "absolute", top: SAFE.top, left: SAFE.left, right: SAFE.right, zIndex: 40,
      display: "flex", justifyContent: "space-between", alignItems: "flex-start",
      fontFamily: FONT.mono, fontSize: 17, letterSpacing: "0.16em", color: COLOR.slate,
    }}>
      <div style={{ maxWidth: 520 }}>{left}</div>
      <div style={{ textAlign: "right", maxWidth: 460 }}>
        <div style={{ color: accent }}>{right}</div>
        {sub ? <div style={{ marginTop: 7, fontSize: 13, color: COLOR.slate, lineHeight: 1.35 }}>{sub}</div> : null}
      </div>
    </div>
  );
}

export function Kicker({ children, color = COLOR.gold, y = 186 }: { children: React.ReactNode; color?: string; y?: number }) {
  return (
    <div style={{
      position: "absolute", left: SAFE.left, top: y, zIndex: 22,
      display: "flex", alignItems: "center", gap: 12,
      fontFamily: FONT.mono, fontWeight: 700, fontSize: 18, letterSpacing: "0.24em", color,
    }}>
      <span style={{ width: 10, height: 10, background: color, display: "inline-block" }} />
      {children}
    </div>
  );
}

export function Headline({ children, size = 62, y = 224, maxWidth = 930, delay = 8, color = COLOR.ivory, family = "serif" }: {
  children: React.ReactNode; size?: number; y?: number; maxWidth?: number; delay?: number; color?: string; family?: "serif" | "display";
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 24, stiffness: 110 } });
  return (
    <div style={{
      position: "absolute", left: SAFE.left, top: y, maxWidth, zIndex: 22,
      fontFamily: family === "display" ? FONT.display : FONT.serif, fontWeight: family === "display" ? 800 : 400, fontSize: size, lineHeight: 1.05, color,
      opacity: Math.min(1, p), transform: `translateY(${(1 - Math.min(1, p)) * 22}px)`,
    }}>{children}</div>
  );
}

export function Reveal({ at, y, x = SAFE.left, size = 52, color = COLOR.ivory, serif = true, maxWidth = 950, flow = false, children }: {
  at: number; y: number; x?: number; size?: number; color?: string; serif?: boolean; maxWidth?: number; flow?: boolean; children: React.ReactNode;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, frame - at), fps, config: { damping: 24, stiffness: 110 } });
  return (
    <div style={{
      position: flow ? "relative" : "absolute", left: flow ? undefined : x, top: flow ? undefined : y, maxWidth,
      zIndex: flow ? undefined : 22,
      fontFamily: serif ? FONT.serif : FONT.body, fontWeight: serif ? 400 : 600,
      fontSize: size, lineHeight: 1.16, color,
      opacity: Math.min(1, p), transform: `translateY(${(1 - Math.min(1, p)) * 18}px)`,
    }}>{children}</div>
  );
}

export function SoftIn({ at, style, dy = 14, children }: {
  at: number; style?: React.CSSProperties; dy?: number; children: React.ReactNode;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < at) return null;
  const p = spring({ frame: Math.max(0, frame - at), fps, config: { damping: 24, stiffness: 130 } });
  return (
    <div style={{ ...style, opacity: Math.min(1, p), transform: `${style?.transform ?? ""} translateY(${(1 - Math.min(1, p)) * dy}px)`.trim() }}>{children}</div>
  );
}

export interface PremiumPhoto { src: string; credit?: string; license?: string; position?: string }

export function PhotoPlate({ photo, x = SAFE.left, y = 430, w = SAFE.width, h = 560, delay = 10, zoomTo = 1.06, label, note, children, accent = COLOR.gold, panelColor = COLOR.panel, pan = false }: {
  photo: PremiumPhoto; x?: number; y?: number; w?: number; h?: number; delay?: number; zoomTo?: number;
  label?: string; note?: string; children?: React.ReactNode; accent?: string; panelColor?: string; pan?: boolean;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 26, stiffness: 110 } });
  const s = interpolate(frame, [delay, delay + 900], [1.0, zoomTo], clamp);
  const panX = pan ? interpolate(frame, [delay, delay + 900], [-22, 22], clamp) : 0;
  const corner = (style: React.CSSProperties): React.CSSProperties => ({ position: "absolute", width: 22, height: 22, opacity: 0.7, ...style });
  const src = photo.src.startsWith("http") ? photo.src : staticFile(photo.src.replace(/^\//, ""));
  return (
    <div style={{
      position: "absolute", left: x, top: y, width: w, height: h, zIndex: 14,
      background: panelColor, border: "1px solid rgba(244,240,232,0.24)",
      boxShadow: "0 26px 70px rgba(0,0,0,0.55)",
      opacity: Math.min(1, p), transform: `translateY(${(1 - Math.min(1, p)) * 18}px)`,
      padding: 12,
    }}>
      <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", background: COLOR.black }}>
        <Img src={src} style={{
          width: "100%", height: "100%", objectFit: "cover",
          objectPosition: photo.position ?? "center", transform: `scale(${s}) translateX(${panX}px)`,
          filter: "grayscale(0.38) contrast(1.08) brightness(0.82) saturate(0.82)",
        }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(10,13,18,0.16)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", inset: 0, boxShadow: "inset 0 0 130px 28px rgba(0,0,0,0.46)", pointerEvents: "none" }} />
        <div style={corner({ left: 10, top: 10, borderTop: `2px solid ${accent}`, borderLeft: `2px solid ${accent}` })} />
        <div style={corner({ right: 10, top: 10, borderTop: `2px solid ${accent}`, borderRight: `2px solid ${accent}` })} />
        <div style={corner({ left: 10, bottom: 10, borderBottom: `2px solid ${accent}`, borderLeft: `2px solid ${accent}` })} />
        <div style={corner({ right: 10, bottom: 10, borderBottom: `2px solid ${accent}`, borderRight: `2px solid ${accent}` })} />
        {label ? (
          <div style={{
            position: "absolute", left: 0, top: 0, padding: "8px 14px",
            background: "rgba(5,7,10,0.86)", color: COLOR.ivory, fontFamily: FONT.mono, fontWeight: 700,
            fontSize: 13, letterSpacing: "0.16em",
            borderRight: "1px solid rgba(244,240,232,0.18)", borderBottom: "1px solid rgba(244,240,232,0.18)",
          }}>{label}</div>
        ) : null}
        <div style={{
          position: "absolute", right: 0, bottom: 0, padding: "7px 11px", maxWidth: "42%",
          whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", textAlign: "right",
          background: "rgba(5,7,10,0.86)", color: "rgba(244,240,232,0.76)",
          fontFamily: FONT.mono, fontSize: 11, letterSpacing: "0.03em",
          borderLeft: "1px solid rgba(244,240,232,0.14)", borderTop: "1px solid rgba(244,240,232,0.14)",
        }}>{photo.credit ?? "Wikimedia Commons"}{photo.license ? ` · ${photo.license}` : ""}</div>
        {note ? (
          <div style={{
            position: "absolute", left: 0, bottom: 0, maxWidth: "44%", padding: "8px 12px",
            background: "rgba(5,7,10,0.86)", color: "rgba(244,240,232,0.86)",
            fontFamily: FONT.mono, fontSize: 12, letterSpacing: "0.03em", lineHeight: 1.4,
            borderRight: "1px solid rgba(244,240,232,0.14)", borderTop: "1px solid rgba(244,240,232,0.14)",
          }}>{note}</div>
        ) : null}
        {children}
      </div>
    </div>
  );
}

/** Berkas footage asli untuk slot ini, bila pemilik proyek sudah menaruhnya (npm run footage:check). */
export function footageFor(slug: string, chapterId: string): string | null {
  const reg = footageRegistry as Record<string, Record<string, string | null>>;
  return reg[slug]?.[chapterId] ?? null;
}

/** Video scale-to-cover: ukur metadata berkas lalu skalakan agar memenuhi plate (crop tengah). */
export function CoverVideo({ src, innerW, innerH }: { src: string; innerW: number; innerH: number }) {
  const [meta, setMeta] = React.useState<{ width: number; height: number } | null>(null);
  const [handle] = React.useState(() => delayRender());
  React.useEffect(() => {
    let cancelled = false;
    getVideoMetadata(src)
      .then((m) => { if (!cancelled) { setMeta({ width: m.width, height: m.height }); continueRender(handle); } })
      .catch(() => { if (!cancelled) continueRender(handle); });
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);
  if (!meta) return null;
  const scale = Math.max(innerW / meta.width, innerH / meta.height);
  return (
    <Video
      src={src} muted loop
      width={Math.round(meta.width * scale)} height={Math.round(meta.height * scale)}
      style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)" }}
    />
  );
}

/**
 * Plate footage asli: <Video> bila berkas ada di public/footage/<slug>/<chapterId>.mp4;
 * bila belum: foto arsip (bila ada) + chip placeholder berlabel path berkas yang ditunggu,
 * atau panel placeholder penuh bila tidak ada foto.
 */
export function FootagePlate({ slug, chapterId, x = SAFE.left, y = 430, w = SAFE.width, h = 560, delay = 10, title, description, photo, label, note, overlay, accent = COLOR.gold, panelColor = COLOR.panel, zoomTo, pan }: {
  slug: string; chapterId: string; x?: number; y?: number; w?: number; h?: number; delay?: number;
  title?: string; description?: string; photo?: PremiumPhoto; label?: string; note?: string; overlay?: React.ReactNode;
  accent?: string; panelColor?: string; zoomTo?: number; pan?: boolean;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 26, stiffness: 110 } });
  const file = footageFor(slug, chapterId);
  const expected = `public/footage/${slug}/${chapterId}.mp4`;
  const frameStyle: React.CSSProperties = {
    position: "absolute", left: x, top: y, width: w, height: h, zIndex: 14,
    background: panelColor, border: "1px solid rgba(244,240,232,0.24)",
    boxShadow: "0 26px 70px rgba(0,0,0,0.55)",
    opacity: Math.min(1, p), transform: `translateY(${(1 - Math.min(1, p)) * 18}px)`,
    padding: 12,
  };
  if (file) {
    return (
      <div style={frameStyle}>
        <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", background: COLOR.black }}>
          <CoverVideo src={staticFile(file)} innerW={w - 24} innerH={h - 24} />
          {label ? (
            <div style={{
              position: "absolute", left: 0, top: 0, padding: "8px 14px",
              background: "rgba(5,7,10,0.86)", color: COLOR.ivory, fontFamily: FONT.mono, fontWeight: 700,
              fontSize: 13, letterSpacing: "0.16em",
              borderRight: "1px solid rgba(244,240,232,0.18)", borderBottom: "1px solid rgba(244,240,232,0.18)",
            }}>{label}</div>
          ) : null}
          <div style={{
            position: "absolute", right: 0, bottom: 0, padding: "7px 11px",
            background: "rgba(5,7,10,0.86)", color: accent, fontFamily: FONT.mono, fontSize: 11, letterSpacing: "0.08em",
          }}>FOOTAGE ASLI</div>
          {overlay ? <div style={{ position: "absolute", right: 14, bottom: 44, pointerEvents: "none" }}>{overlay}</div> : null}
        </div>
      </div>
    );
  }
  if (photo) {
    return <PhotoPlate photo={photo} x={x} y={y} w={w} h={h} delay={delay} label={label} note={note} accent={accent} panelColor={panelColor} zoomTo={zoomTo} pan={pan}>{overlay ? <div style={{ position: "absolute", right: 14, bottom: 44, pointerEvents: "none" }}>{overlay}</div> : null}</PhotoPlate>;
  }
  return (
    <div style={frameStyle}>
      <div style={{ position: "relative", height: "100%", overflow: "hidden", background: COLOR.black, padding: "22px 28px" }}>
        <svg width="84" height="64" viewBox="0 0 120 92" style={{ opacity: 0.9 }}>
          <rect x="6" y="26" width="108" height="60" fill="none" stroke={accent} strokeWidth="3" />
          <path d="M6 26 L114 10 L114 26 Z" fill={accent} opacity="0.85" />
          <path d="M30 22 L44 14 M58 18 L72 11 M86 14 L100 9" stroke={COLOR.inkDeep} strokeWidth="4" />
          <circle cx="60" cy="56" r="10" fill="none" stroke={COLOR.ivory} strokeWidth="2.4" />
          <path d="M60 48 V56 L66 60" stroke={COLOR.ivory} strokeWidth="2.4" fill="none" />
        </svg>
        <div style={{ marginTop: 12, fontFamily: FONT.mono, fontWeight: 700, fontSize: 13, letterSpacing: "0.18em", color: accent }}>
          FOOTAGE ASLI — PLACEHOLDER
        </div>
        {title ? <div style={{ marginTop: 8, fontFamily: FONT.serif, fontSize: 28, lineHeight: 1.1, color: COLOR.ivory }}>{title}</div> : null}
        {description ? <div style={{ marginTop: 6, fontFamily: FONT.body, fontWeight: 600, fontSize: 17, lineHeight: 1.3, color: "rgba(244,240,232,0.78)" }}>{description}</div> : null}
        <div style={{
          position: "absolute", left: 28, right: 28, bottom: 14, padding: "9px 13px",
          background: accent, color: "#0A0D12", fontFamily: FONT.mono, fontWeight: 700, fontSize: 12, letterSpacing: "0.03em", lineHeight: 1.35,
        }}>
          TARUH BERKAS DI: {expected}
        </div>
      </div>
    </div>
  );
}

export function CaptionTrack({ chapter, dur, bottom = SAFE.bottom, maxWidth = SAFE.width, accent, bare = false }: {
  chapter: Chapter; dur: number; bottom?: number; maxWidth?: number; accent?: string; bare?: boolean;
}) {
  const frame = useCurrentFrame();
  const chunks = captionChunks(chapter.lines);
  const starts = chunkStarts(chapter.lines, dur);
  const ci = chunkIndexAt(chapter.lines, dur, frame);
  const start = starts[ci] ?? 0;
  const op = interpolate(frame, [start, start + 6], [0, 1], clamp);
  const rise = interpolate(frame, [start, start + 8], [8, 0], clamp);
  return (
    <div style={{ position: "absolute", left: SAFE.left, bottom, width: maxWidth, zIndex: 30 }}>
      <div style={{
        position: "relative", minHeight: 112, display: "flex", alignItems: "center", justifyContent: "center",
        background: "rgba(6,8,12,0.86)", padding: "20px 28px", overflow: "hidden",
        borderLeft: accent && !bare ? `5px solid ${accent}` : undefined,
      }}>
        <div style={{
          flex: 1, textAlign: "center", fontFamily: FONT.body, fontWeight: 600, fontSize: 35,
          lineHeight: 1.3, letterSpacing: "0.005em", color: COLOR.ivory,
          opacity: op, transform: `translateY(${rise}px)`,
        }}>{chunks[ci] ?? ""}</div>
      </div>
    </div>
  );
}

export function Stamp({ text, sub, at, x, y, rotate = -4, color = COLOR.crimson, size = 28 }: {
  text: string; sub?: string; at: number; x: number; y: number; rotate?: number; color?: string; size?: number;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < at) return null;
  const p = spring({ frame: Math.max(0, frame - at), fps, config: { damping: 12, stiffness: 220 } });
  return (
    <div style={{
      position: "absolute", left: x, top: y, zIndex: 24,
      transform: `rotate(${rotate}deg) scale(${0.88 + 0.12 * Math.min(1, p)})`,
      opacity: Math.min(1, p), border: `4px solid ${color}`, outline: `1px solid ${color}`, outlineOffset: 3,
      background: "rgba(6,8,12,0.88)", padding: "8px 11px", maxWidth: 540,
      boxShadow: "0 12px 34px rgba(0,0,0,0.5)",
    }}>
      <div style={{ border: `1px solid ${color}`, padding: "8px 12px" }}>
        <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: size, letterSpacing: "0.07em", color, lineHeight: 1.1 }}>{text}</div>
        {sub ? <div style={{ fontFamily: FONT.mono, fontSize: 13, letterSpacing: "0.18em", color: "rgba(244,240,232,0.76)", marginTop: 6 }}>{sub}</div> : null}
      </div>
    </div>
  );
}

export function PaperCard({ x = SAFE.left, y = 420, w = SAFE.width, h = 720, delay = 10, children, paper = COLOR.paper, paperInk = COLOR.paperInk }: {
  x?: number; y?: number; w?: number; h?: number; delay?: number; children: React.ReactNode; paper?: string; paperInk?: string;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const raw = React.useId();
  const pid = "paper" + raw.replace(/[^a-zA-Z0-9]/g, "");
  const p = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 28, stiffness: 105 } });
  return (
    <div style={{
      position: "absolute", left: x, top: y, width: w, height: h, zIndex: 14,
      background: paper, color: paperInk, overflow: "hidden",
      boxShadow: "0 30px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(26,23,18,0.35)",
      opacity: Math.min(1, p), transform: `translateY(${(1 - Math.min(1, p)) * 22}px)`,
    }}>
      <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <defs>
          <pattern id={pid} width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="0.9" fill="rgba(26,23,18,0.1)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${pid})`} />
      </svg>
      <div style={{ position: "relative", zIndex: 1, padding: "38px 44px 30px 44px", height: "100%", display: "flex", flexDirection: "column" }}>{children}</div>
    </div>
  );
}

export function PaperLabel({ children }: { children: React.ReactNode }) {
  return <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 13, letterSpacing: "0.2em", color: "rgba(26,23,18,0.5)" }}>{children}</div>;
}

export function PaperRule({ margin = "18px 0" }: { margin?: string }) {
  return <div style={{ height: 1, background: "rgba(26,23,18,0.2)", margin }} />;
}

export function CreditLine({ left, right }: { left: string; right: string }) {
  return (
    <div style={{
      position: "absolute", left: SAFE.left, right: SAFE.right, bottom: 28, zIndex: 40,
      display: "flex", justifyContent: "space-between", gap: 20,
      fontFamily: FONT.mono, fontSize: 11, letterSpacing: "0.08em", color: "rgba(137,147,163,0.85)",
    }}>
      <div>{left}</div>
      <div style={{ textAlign: "right" }}>{right}</div>
    </div>
  );
}

export function DateStripRow({ items, at, activeIndex = -1, accent = COLOR.gold, danger = COLOR.crimson }: {
  items: Array<{ date: string; label: string }>; at: number; activeIndex?: number; accent?: string; danger?: string;
}) {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "relative", paddingTop: 4 }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 13, height: 2, background: "rgba(244,240,232,0.16)" }} />
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        {items.map((it, i) => {
          const on = interpolate(frame, [at + i * 26, at + i * 26 + 20], [0, 1], clamp);
          const active = i === activeIndex;
          const col = active ? danger : accent;
          return (
            <div key={`${it.date}-${i}`} style={{ opacity: on, maxWidth: 220 }}>
              <div style={{ width: 18, height: 18, background: active ? col : COLOR.inkDeep, border: `3px solid ${col}` }} />
              <div style={{ marginTop: 10, fontFamily: FONT.mono, fontWeight: 700, fontSize: 16, letterSpacing: "0.06em", color: col }}>{it.date}</div>
              <div style={{ marginTop: 4, fontFamily: FONT.body, fontWeight: 600, fontSize: 19, lineHeight: 1.25, color: COLOR.ivory }}>{it.label}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
