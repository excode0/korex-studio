import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { ArtDirection } from "../../remotion/premium/art-direction";
import { FONT, SAFE } from "../../remotion/premium/tokens";
import { CoverVideo, footageFor, type PremiumPhoto } from "../../remotion/premium/primitives";
import { captionChunks, captionLines, type Chapter } from "../../lib/story";
import { chunkIndexAt, chunkStarts } from "../../lib/timing";
import { isRemoteUrl } from "../../lib/asset-url";

/**
 * UI KIT CHANNEL KOREX — editorial hangat (README: Warm Editorial + Elegant Cinematic).
 * Halaman Warm Cream, tinta Deep Navy, aksen Soft Flame Orange / Warm Orange.
 * Hanya memakai 5 warna resmi README.
 */

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Reveal masuk khas KOREX (fade + naik) — pengganti animasi generik engine. */
export function KOReveal({ at = 12, style, children }: {
  at?: number; style?: React.CSSProperties; children: React.ReactNode;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < at) return null;
  const p = spring({ frame: Math.max(0, frame - at), fps, config: { damping: 22, stiffness: 130 } });
  return (
    <div style={{
      ...style,
      opacity: Math.min(1, p),
      transform: `${style?.transform ?? ""} translateY(${(1 - Math.min(1, p)) * 18}px)`.trim(),
    }}>{children}</div>
  );
}

export function KOBg({ dir }: { dir: ArtDirection; tone?: "deep" | "ink" }) {
  return (
    <AbsoluteFill style={{ background: dir.ivory, overflow: "hidden" }}>
      <svg width="100%" height="100%" viewBox="0 0 1080 1920" preserveAspectRatio="none" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <pattern id="korex-ui-halftone" width="28" height="28" patternUnits="userSpaceOnUse">
            <circle cx="6" cy="6" r="2.2" fill={dir.ink} fillOpacity="0.10" />
            <circle cx="20" cy="20" r="1.4" fill={dir.ink} fillOpacity="0.07" />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill="url(#korex-ui-halftone)" />
        <circle cx="1060" cy="330" r="270" fill="none" stroke={dir.accent} strokeOpacity="0.55" strokeWidth="3" />
        <circle cx="1060" cy="330" r="340" fill="none" stroke={dir.ink} strokeOpacity="0.14" strokeWidth="2" strokeDasharray="3 12" />
        <circle cx="30" cy="1790" r="220" fill="none" stroke={dir.accent2} strokeOpacity="0.4" strokeWidth="3" />
        <rect x="0" y="0" width="1080" height="16" fill={dir.accent} />
        <rect x="0" y="1884" width="1080" height="36" fill={dir.ink} />
      </svg>
    </AbsoluteFill>
  );
}

export function KOMeta({ dir, left, right, sub, index, total, dur }: {
  dir: ArtDirection; left: string; right: string; sub?: string; index: number; total: number; dur: number;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = (index + frame / Math.max(1, dur)) / Math.max(1, total);
  const slide = spring({ frame, fps, config: { damping: 20, stiffness: 140 } });
  return (
    <>
      <div style={{ position: "absolute", left: 0, right: 0, top: 16, height: 6, background: "rgba(31,46,72,0.14)", zIndex: 50 }}>
        <div style={{ width: `${Math.min(100, Math.max(0, p * 100))}%`, height: "100%", background: dir.ink }} />
      </div>
      <div style={{
        position: "absolute", top: 62, left: SAFE.left, right: SAFE.right, zIndex: 40,
        display: "flex", justifyContent: "space-between", alignItems: "flex-start",
      }}>
        <div style={{
          display: "flex", alignItems: "center", gap: 12,
          transform: `translateX(${(1 - slide) * -28}px)`, opacity: slide,
        }}>
          <span style={{
            background: dir.accent, color: dir.paperInk, fontFamily: FONT.display, fontWeight: 800,
            fontSize: 21, letterSpacing: "0.1em", padding: "6px 16px", borderRadius: 999,
          }}>KOREX</span>
          <span style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 14, letterSpacing: "0.14em", color: dir.ink }}>{left}</span>
        </div>
        <div style={{ textAlign: "right", maxWidth: 450 }}>
          <div style={{ fontFamily: FONT.display, fontWeight: 800, fontSize: 21, letterSpacing: "0.02em", color: dir.ink }}>{right}</div>
          {sub ? <div style={{ marginTop: 5, fontFamily: FONT.mono, fontSize: 12.5, letterSpacing: "0.08em", color: dir.ink, opacity: 0.65, lineHeight: 1.35 }}>{sub}</div> : null}
        </div>
      </div>
    </>
  );
}

export function KOKicker({ dir, y = 186, children }: { dir: ArtDirection; y?: number; children: React.ReactNode }) {
  const frame = useCurrentFrame();
  const op = interpolate(frame, [4, 16], [0, 1], clamp);
  return (
    <div style={{
      position: "absolute", left: SAFE.left, top: y, zIndex: 22, opacity: op,
      display: "flex", alignItems: "center", gap: 12,
      fontFamily: FONT.display, fontWeight: 800, fontSize: 20, letterSpacing: "0.08em", color: dir.ink,
    }}>
      <span style={{ width: 44, height: 44, borderRadius: 999, background: dir.accent, color: dir.paperInk, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>
        ✦
      </span>
      {children}
    </div>
  );
}

export function KOHeadline({ dir, y = 228, size = 62, children }: { dir: ArtDirection; y?: number; size?: number; children: React.ReactNode }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 22, stiffness: 120 } });
  return (
    <div style={{
      position: "absolute", left: SAFE.left, top: y, maxWidth: 930, zIndex: 22,
      fontFamily: FONT.display, fontWeight: 800, fontSize: size, lineHeight: 1.02, letterSpacing: "-0.015em", color: dir.ink,
      opacity: Math.min(1, p), transform: `translateY(${(1 - Math.min(1, p)) * 24}px)`,
    }}>{children}</div>
  );
}

/** Poin editorial KOREX: penanda orange + teks navy, rata kiri, tanpa kotak. */
export function KOChips({ dir, top, rows }: { dir: ArtDirection; top: number; rows: { lines: string[]; starts: number[] } }) {
  return (
    <div style={{ position: "absolute", left: SAFE.left, top, width: 500, zIndex: 22 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {rows.lines.map((line, i) => {
          const at = Math.max(24, rows.starts[i] ?? i * 40);
          return <Point key={i} at={at} n={i + 1} dir={dir}>{line}</Point>;
        })}
      </div>
    </div>
  );
}

function Point({ at, n, dir, children }: { at: number; n: number; dir: ArtDirection; children: React.ReactNode }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < at) return null;
  const p = spring({ frame: frame - at, fps, config: { damping: 16, stiffness: 170 } });
  return (
    <div style={{
      display: "flex", gap: 14, alignItems: "baseline",
      opacity: Math.min(1, p), transform: `translateY(${(1 - Math.min(1, p)) * 14}px)`,
    }}>
      <span style={{
        fontFamily: FONT.display, fontWeight: 800, fontSize: 16, color: dir.ivory,
        background: dir.accent, borderRadius: 999, padding: "3px 9px", minWidth: 30, textAlign: "center",
      }}>{String(n).padStart(2, "0")}</span>
      <span style={{ fontFamily: FONT.display, fontWeight: 800, fontSize: 25, lineHeight: 1.2, color: dir.ink }}>{children}</span>
    </div>
  );
}

/** Baris narasi ringkas KOREX (display tebal navy di atas krem). */
export function KOText({ dir, lines, starts, size = 31 }: { dir: ArtDirection; lines: string[]; starts: number[]; size?: number }) {
  return (
    <div>
      {lines.map((line, i) => (
        <TextRow key={i} at={Math.max(14, starts[i] ?? i * 40)} dir={dir} size={size}>{line}</TextRow>
      ))}
    </div>
  );
}

function TextRow({ at, dir, size, children }: { at: number; dir: ArtDirection; size: number; children: React.ReactNode }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < at) return null;
  const p = spring({ frame: frame - at, fps, config: { damping: 24, stiffness: 130 } });
  return (
    <div style={{
      display: "flex", gap: 14, alignItems: "baseline", marginTop: at > 20 ? 20 : 0,
      opacity: Math.min(1, p), transform: `translateY(${(1 - Math.min(1, p)) * 12}px)`,
      borderBottom: `1px solid ${dir.ink}22`, paddingBottom: 12,
    }}>
      <span style={{ width: 12, height: 24, background: dir.accent, display: "inline-block", flex: "none" }} />
      <span style={{ fontFamily: FONT.display, fontWeight: 800, fontSize: size, lineHeight: 1.25, color: dir.ink }}>{children}</span>
    </div>
  );
}

/** Bingkai diagram KOREX 720×360: kartu sinematik navy membulat di atas halaman krem. */
export function KODiagramShell({ dir, title, note, w, h, at = 10, children }: {
  dir: ArtDirection; title: string; note: string; w: number; h: number; at?: number; children: React.ReactNode;
}) {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 18], [0, 1], clamp);
  return (
    <div style={{ width: w, height: h }}>
      <svg viewBox="0 0 720 360" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
        <defs>
          <pattern id="korex-shell-halftone" width="26" height="26" patternUnits="userSpaceOnUse">
            <circle cx="5" cy="5" r="1.9" fill={dir.ivory} fillOpacity="0.07" />
          </pattern>
        </defs>
        <rect x="1" y="1" width="718" height="358" rx="22" fill={dir.inkDeep} stroke={dir.accent} strokeWidth="2.5" opacity={p} />
        <rect x="1" y="1" width="718" height="358" rx="22" fill="url(#korex-shell-halftone)" opacity={p} />
        <text x="30" y="42" fontFamily={FONT.display} fontWeight="800" fontSize="18" letterSpacing="0.04em" fill={dir.ivory} opacity={p}>{title}</text>
        <text x="692" y="40" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="12" letterSpacing="0.1em" fill={dir.accent2} opacity={p}>{note}</text>
        <line x1="30" y1="56" x2="690" y2="56" stroke={dir.ivory} strokeOpacity="0.16" opacity={p} />
        <g opacity={p}>{children}</g>
      </svg>
    </div>
  );
}

/** Caption VO khas KOREX: piring navy, teks krem, highlight Warm Orange. */
export function KOCaption({ dir, chapter, dur, bottom = 170, maxWidth = 800 }: {
  dir: ArtDirection; chapter: Chapter; dur: number; bottom?: number; maxWidth?: number;
}) {
  const frame = useCurrentFrame();
  const chunks = captionChunks(chapter.lines);
  const ci = chunkIndexAt(chapter.lines, dur, frame);
  const text = chunks[ci] ?? "";
  const wrapped = captionLines(text, 30);
  const size = wrapped.length > 1 ? 24 : 28;
  const highlight = (line: string) =>
    line.split(/(\d[\d.,]*)/g).map((seg, i) =>
      i % 2 === 1 ? <span key={i} style={{ color: dir.accent }}>{seg}</span> : seg);
  return (
    <div style={{ position: "absolute", left: (1080 - maxWidth) / 2, bottom, width: maxWidth, zIndex: 30 }}>
      <div style={{
        position: "relative", display: "flex", alignItems: "center", justifyContent: "center",
        background: dir.ink, padding: "10px 20px 11px", overflow: "hidden",
        borderRadius: 14, boxShadow: `4px 4px 0 ${dir.accent}`,
      }}>
        <div style={{
          flex: 1, textAlign: "center", fontFamily: FONT.display, fontWeight: 700, fontSize: size,
          lineHeight: 1.22, letterSpacing: "0.01em", color: dir.ivory, textTransform: "uppercase",
        }}>
          {wrapped.map((ln, i) => (
            <div key={i} style={{ display: "block" }}>{highlight(ln)}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Placeholder footage ukuran slot asli bergaya KOREX (kartu navy di halaman krem). */
export function KOFootagePlaceholder({ x, y, w, h, label, brief, filename, accent, panelColor }: {
  x: number; y: number; w: number; h: number; label: string; brief?: string; filename?: string; accent: string; panelColor?: string;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 24, stiffness: 120 } });
  return (
    <div style={{
      position: "absolute", left: x, top: y, width: w, height: h, zIndex: 14,
      background: panelColor ?? "#1F2E48", border: `3px solid ${accent}`, borderRadius: 26,
      boxShadow: `10px 10px 0 #EA7D5B`, padding: 14, boxSizing: "border-box",
      opacity: Math.min(1, p), transform: `translateY(${(1 - Math.min(1, p)) * 20}px)`,
    }}>
      <div style={{
        position: "relative", width: "100%", height: "100%", overflow: "hidden",
        border: "2px dashed rgba(248,233,213,0.36)", borderRadius: 16, background: "rgba(248,233,213,0.04)",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        gap: 12, padding: 24, boxSizing: "border-box", textAlign: "center",
      }}>
        <span style={{
          fontFamily: FONT.display, fontWeight: 800, fontSize: 13, letterSpacing: "0.14em",
          color: "#1F2E48", background: accent, borderRadius: 999, padding: "5px 14px",
        }}>SLOT FOOTAGE — BELUM TERSEDIA</span>
        <div style={{ fontFamily: FONT.mono, fontSize: 11, letterSpacing: "0.14em", color: "rgba(248,233,213,0.6)" }}>{w} × {h}px</div>
        <div style={{ fontFamily: FONT.display, fontWeight: 800, fontSize: Math.max(26, Math.min(42, w / 15)), lineHeight: 1.06, color: "#F8E9D5" }}>{label}</div>
        {brief ? <div style={{ fontFamily: FONT.body, fontWeight: 600, fontSize: 18, lineHeight: 1.35, color: "rgba(248,233,213,0.78)", maxWidth: w - 90 }}>{brief}</div> : null}
        {filename ? (
          <div style={{
            marginTop: 2, fontFamily: FONT.mono, fontWeight: 700, fontSize: 12.5, letterSpacing: "0.03em",
            color: "#F8E9D5", border: "1px solid rgba(248,233,213,0.35)", borderRadius: 999, padding: "7px 14px",
            lineHeight: 1.35, maxWidth: "100%",
          }}>{filename}</div>
        ) : null}
      </div>
    </div>
  );
}

/** Lapisan grade pemersatu (README §4C): vignette navy + wash krem tipis di atas stack media, di bawah caption. Tanpa gradient. */
export function KOUnifiedGrade() {
  return (
    <div style={{
      position: "absolute", left: 0, right: 0, top: 0, bottom: 0, zIndex: 28, pointerEvents: "none",
      background: "rgba(248,233,213,0.05)", boxShadow: "inset 0 0 190px rgba(31,46,72,0.22)",
    }} />
  );
}

/** Plate arsip KOREX: kartu navy membulat berbingkai orange dengan bayangan
 * offset, foto bernada hangat, atau video asli, atau kartu placeholder KOREX.
 * Menggantikan FootagePlate engine agar semua visual milik channel sendiri. */
export function KOFootagePlate({
  slug, chapterId, x = 60, y = 430, w = 960, h = 560, delay = 10,
  photo, label, note, accent, panelColor, zoomTo = 1.05, filename, placeholder,
}: {
  slug: string; chapterId: string; x?: number; y?: number; w?: number; h?: number; delay?: number;
  photo?: PremiumPhoto; label?: string; note?: string; accent?: string; panelColor?: string;
  zoomTo?: number; filename?: string; placeholder?: boolean; title?: string; description?: string; pan?: boolean;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 24, stiffness: 120 } });
  const file = footageFor(slug, chapterId);
  const expected = filename ?? `public/footage/${slug}/${chapterId}.mp4`;
  const acc = accent ?? "#EA7D5B";
  const localSrc = photo?.src && !isRemoteUrl(photo.src) ? photo.src : "";
  if (!file && (placeholder || !localSrc)) {
    return <KOFootagePlaceholder x={x} y={y} w={w} h={h} label={label ?? ""} brief={note} filename={expected} accent={acc} panelColor={panelColor} />;
  }
  const sc = interpolate(frame, [delay, delay + 900], [1.0, zoomTo], clamp);
  const frameStyle: React.CSSProperties = {
    position: "absolute", left: x, top: y, width: w, height: h, zIndex: 14,
    background: panelColor ?? "#1F2E48", border: `3px solid ${acc}`, borderRadius: 26,
    boxShadow: "10px 10px 0 #EA7D5B", padding: 12, boxSizing: "border-box",
    opacity: Math.min(1, p), transform: `translateY(${(1 - Math.min(1, p)) * 20}px)`,
  };
  return (
    <div style={frameStyle}>
      <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", background: "#16233A", borderRadius: 16 }}>
        {file ? (
          <CoverVideo src={staticFile(file)} innerW={w - 30} innerH={h - 30} />
        ) : (
          <Img src={localSrc} style={{
            width: "100%", height: "100%", objectFit: "cover", objectPosition: photo!.position ?? "center",
            transform: `scale(${sc})`, filter: "contrast(1.04) brightness(0.96) saturate(0.94)",
          }} />
        )}
        {label ? (
          <div style={{
            position: "absolute", left: 14, top: 14, padding: "7px 15px", borderRadius: 999,
            background: acc, color: "#1F2E48", fontFamily: FONT.display, fontWeight: 800,
            fontSize: 13.5, letterSpacing: "0.06em",
          }}>{label}</div>
        ) : null}
        {file ? (
          <div style={{
            position: "absolute", right: 14, bottom: 14, padding: "7px 14px", borderRadius: 999,
            background: "#F8E9D5", color: "#1F2E48", fontFamily: FONT.mono, fontWeight: 700,
            fontSize: 12, letterSpacing: "0.08em",
          }}>FOOTAGE ASLI · KOREX</div>
        ) : (
          <>
            {note ? (
              <div style={{
                position: "absolute", left: 14, bottom: 14, maxWidth: w < 620 ? "52%" : "60%", padding: "9px 13px",
                borderRadius: 12, background: "rgba(22,35,58,0.9)",
                fontFamily: FONT.body, fontWeight: 600, fontSize: 14.5, lineHeight: 1.35, color: "#F8E9D5",
              }}>{note}</div>
            ) : null}
            <div style={{
              position: "absolute", right: 14, bottom: 14, maxWidth: w < 620 ? "42%" : undefined, padding: "7px 12px", borderRadius: 999,
              background: "#F8E9D5", color: "#1F2E48", fontFamily: FONT.mono, fontWeight: 700,
              fontSize: 10.5, letterSpacing: "0.04em",
            }}>
              {photo!.credit ?? "Wikimedia Commons"}{photo!.license ? ` · ${photo!.license}` : ""}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
