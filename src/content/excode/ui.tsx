import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { ArtDirection } from "../../remotion/premium/art-direction";
import { FONT, SAFE } from "../../remotion/premium/tokens";
import { CoverVideo, footageFor, type PremiumPhoto } from "../../remotion/premium/primitives";
import { captionChunks, captionLines, type Chapter } from "../../lib/story";
import { chunkIndexAt, chunkStarts } from "../../lib/timing";
import { isRemoteUrl } from "../../lib/asset-url";

/**
 * UI KIT CHANNEL EXCODE — lembar teknis minimal.
 * Near Black + Charcoal, Crimson sebagai identitas, Electric Blue hanya untuk data.
 * Grid rata kiri yang rapi, garis rambut, label mono, tanpa hiasan HUD berlebih.
 */

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Reveal masuk khas EXCODE (geser tajam + fade) — pengganti animasi generik engine. */
export function EXReveal({ at = 12, style, children }: {
  at?: number; style?: React.CSSProperties; children: React.ReactNode;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < at) return null;
  const p = spring({ frame: Math.max(0, frame - at), fps, config: { damping: 26, stiffness: 140 } });
  return (
    <div style={{
      ...style,
      opacity: Math.min(1, p),
      transform: `${style?.transform ?? ""} translateY(${(1 - Math.min(1, p)) * 14}px)`.trim(),
    }}>{children}</div>
  );
}

export function EXBg({ dir }: { dir: ArtDirection; tone?: "deep" | "ink" }) {
  return (
    <AbsoluteFill style={{ background: dir.ink, overflow: "hidden" }}>
      <svg width="100%" height="100%" viewBox="0 0 1080 1920" preserveAspectRatio="none" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <pattern id="excode-ui-grid" width="80" height="80" patternUnits="userSpaceOnUse">
            <path d="M80 0H0V80" fill="none" stroke={dir.ivory} strokeOpacity="0.035" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill="url(#excode-ui-grid)" />
        <rect x="0" y="0" width="1080" height="6" fill={dir.accent} />
      </svg>
    </AbsoluteFill>
  );
}

export function EXMeta({ dir, left, right, sub, index, total, dur }: {
  dir: ArtDirection; left: string; right: string; sub?: string; index: number; total: number; dur: number;
}) {
  const frame = useCurrentFrame();
  const p = (index + frame / Math.max(1, dur)) / Math.max(1, total);
  return (
    <>
      <div style={{ position: "absolute", left: 0, right: 0, top: 6, height: 2, background: "rgba(245,245,245,0.08)", zIndex: 50 }}>
        <div style={{ width: `${Math.min(100, Math.max(0, p * 100))}%`, height: "100%", background: dir.accent2 }} />
      </div>
      <div style={{
        position: "absolute", top: 42, left: SAFE.left, right: SAFE.right, zIndex: 40,
        display: "flex", justifyContent: "space-between", alignItems: "flex-start",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: FONT.mono, fontSize: 14, letterSpacing: "0.12em" }}>
          <span style={{ width: 11, height: 11, background: dir.accent, display: "inline-block" }} />
          <span style={{ color: dir.ivory, fontWeight: 700, letterSpacing: "0.18em" }}>EXCODE</span>
          <span style={{ color: dir.muted }}>/</span>
          <span style={{ color: "rgba(245,245,245,0.78)" }}>{left}</span>
        </div>
        <div style={{ textAlign: "right", maxWidth: 430 }}>
          <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 14, letterSpacing: "0.1em", color: dir.ivory }}>{right}</div>
          {sub ? <div style={{ marginTop: 5, fontFamily: FONT.mono, fontSize: 11.5, letterSpacing: "0.06em", color: dir.muted, lineHeight: 1.4 }}>{sub}</div> : null}
        </div>
      </div>
      <div style={{ position: "absolute", top: 96, left: SAFE.left, right: SAFE.right, height: 1, background: "rgba(245,245,245,0.10)", zIndex: 40 }} />
    </>
  );
}

export function EXKicker({ dir, y = 150, children }: { dir: ArtDirection; y?: number; children: React.ReactNode }) {
  const frame = useCurrentFrame();
  const op = interpolate(frame, [4, 16], [0, 1], clamp);
  return (
    <div style={{
      position: "absolute", left: SAFE.left, top: y, zIndex: 22, opacity: op,
      display: "flex", alignItems: "center", gap: 10,
      fontFamily: FONT.mono, fontWeight: 700, fontSize: 14, letterSpacing: "0.2em", color: dir.accent,
    }}>
      <span style={{ width: 26, height: 2, background: dir.accent, display: "inline-block" }} />
      {children}
    </div>
  );
}

export function EXHeadline({ dir, y = 186, size = 60, children }: { dir: ArtDirection; y?: number; size?: number; children: React.ReactNode }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 24, stiffness: 130 } });
  return (
    <div style={{
      position: "absolute", left: SAFE.left, top: y, width: SAFE.width, zIndex: 22,
      fontFamily: FONT.display, fontWeight: 800, fontSize: size, lineHeight: 1.05, letterSpacing: "-0.02em", color: dir.ivory,
      opacity: Math.min(1, p), transform: `translateY(${(1 - Math.min(1, p)) * 18}px)`,
    }}>{children}</div>
  );
}

/** Poin EXCODE: daftar bersih rata kiri, indeks biru, garis rambut bawah. */
export function EXChips({ dir, top, rows }: { dir: ArtDirection; top: number; rows: { lines: string[]; starts: number[] } }) {
  return (
    <div style={{ position: "absolute", left: SAFE.left, top, width: SAFE.width, zIndex: 22 }}>
      {rows.lines.map((line, i) => {
        const at = Math.max(24, rows.starts[i] ?? i * 40);
        return <Row key={i} at={at} n={i + 1} dir={dir}>{line}</Row>;
      })}
    </div>
  );
}

function Row({ at, n, dir, children }: { at: number; n: number; dir: ArtDirection; children: React.ReactNode }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < at) return null;
  const p = spring({ frame: frame - at, fps, config: { damping: 28, stiffness: 150 } });
  return (
    <div style={{
      display: "flex", gap: 16, alignItems: "baseline", marginTop: n > 1 ? 12 : 0, paddingBottom: 10,
      borderBottom: "1px solid rgba(245,245,245,0.10)",
      opacity: Math.min(1, p), transform: `translateY(${(1 - Math.min(1, p)) * 8}px)`,
    }}>
      <span style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 15, color: dir.accent2, minWidth: 26 }}>
        {String(n).padStart(2, "0")}
      </span>
      <span style={{ fontFamily: FONT.body, fontWeight: 600, fontSize: 22, lineHeight: 1.32, color: dir.ivory }}>{children}</span>
    </div>
  );
}

/** Baris narasi EXCODE dengan penomoran langkah teknis. */
export function EXNumbered({ dir, lines, starts, size = 27 }: { dir: ArtDirection; lines: string[]; starts: number[]; size?: number }) {
  return (
    <div>
      {lines.map((line, i) => (
        <NRow key={i} at={Math.max(14, starts[i] ?? i * 40)} index={i} dir={dir} size={size}>{line}</NRow>
      ))}
    </div>
  );
}

function NRow({ at, index, dir, size, children }: { at: number; index: number; dir: ArtDirection; size: number; children: React.ReactNode }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < at) return null;
  const p = spring({ frame: frame - at, fps, config: { damping: 26, stiffness: 140 } });
  return (
    <div style={{
      display: "flex", gap: 16, alignItems: "baseline", marginTop: index === 0 ? 0 : 14, paddingBottom: 10,
      borderBottom: "1px solid rgba(245,245,245,0.10)",
      opacity: Math.min(1, p), transform: `translateY(${(1 - Math.min(1, p)) * 8}px)`,
    }}>
      <span style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 15, color: dir.accent2, minWidth: 26 }}>{String(index + 1).padStart(2, "0")}</span>
      <span style={{ fontFamily: FONT.body, fontWeight: 600, fontSize: size, lineHeight: 1.32, color: dir.ivory }}>{children}</span>
    </div>
  );
}

/** Bingkai diagram EXCODE 720×360: panel charcoal rata, garis rambut, header mono. */
export function EXDiagramShell({ dir, title, note, w, h, at = 10, children }: {
  dir: ArtDirection; title: string; note: string; w: number; h: number; at?: number; children: React.ReactNode;
}) {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 18], [0, 1], clamp);
  return (
    <div style={{ width: w, height: h }}>
      <svg viewBox="0 0 720 360" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
        <rect x="0" y="0" width="720" height="360" fill={dir.panel} opacity={p} />
        <rect x="0" y="0" width="720" height="360" fill="none" stroke={dir.ivory} strokeOpacity="0.14" opacity={p} />
        <rect x="0" y="0" width="720" height="3" fill={dir.accent} opacity={p} />
        <rect x="18" y="22" width="8" height="8" fill={dir.accent2} opacity={p} />
        <text x="36" y="32" fontFamily={FONT.mono} fontWeight="700" fontSize="13" letterSpacing="0.12em" fill={dir.ivory} opacity={p}>{title}</text>
        <text x="694" y="32" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" letterSpacing="0.08em" fill={dir.accent2} opacity={p}>{note}</text>
        <line x1="18" y1="46" x2="702" y2="46" stroke={dir.ivory} strokeOpacity="0.12" opacity={p} />
        <text x="18" y="348" fontFamily={FONT.mono} fontSize="9" letterSpacing="0.2em" fill={dir.muted} opacity={p * 0.75}>EXCODE · TECHNOLOGY EXPLAINED SIMPLY</text>
        <g opacity={p}>{children}</g>
      </svg>
    </div>
  );
}

/** Caption VO EXCODE: blok charcoal rata kiri, prompt crimson, 1–2 baris seimbang. */
export function EXCaption({ dir, chapter, dur, bottom = 170, maxWidth = 800 }: {
  dir: ArtDirection; chapter: Chapter; dur: number; bottom?: number; maxWidth?: number;
}) {
  const frame = useCurrentFrame();
  const chunks = captionChunks(chapter.lines);
  const ci = chunkIndexAt(chapter.lines, dur, frame);
  const lines = captionLines(chunks[ci] ?? "", 30);
  const size = lines.length > 1 ? 23 : 27;
  return (
    <div style={{ position: "absolute", left: (1080 - maxWidth) / 2, bottom, width: maxWidth, zIndex: 30 }}>
      <div style={{
        position: "relative", display: "flex", alignItems: "flex-start", gap: 10,
        background: "rgba(24,24,27,0.88)", padding: "10px 18px 11px 16px", overflow: "hidden",
        borderLeft: `4px solid ${dir.accent}`, borderTop: "1px solid rgba(245,245,245,0.10)",
      }}>
        <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 20, color: dir.accent, lineHeight: 1.1, marginTop: 2 }}>&gt;</div>
        <div style={{
          flex: 1, fontFamily: FONT.body, fontWeight: 600, fontSize: size,
          lineHeight: 1.28, color: dir.ivory,
        }}>
          {lines.map((ln, i) => (
            <div key={i} style={{ display: "block" }}>
              {ln.split(/(\d[\d.,]*)/g).map((seg, j) =>
                j % 2 === 1 ? <span key={j} style={{ color: dir.accent2 }}>{seg}</span> : seg)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Placeholder footage ukuran slot asli bergaya EXCODE yang rapi. */
export function EXFootagePlaceholder({ x, y, w, h, label, brief, filename, accent, panelColor }: {
  x: number; y: number; w: number; h: number; label: string; brief?: string; filename?: string; accent: string; panelColor?: string;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 26, stiffness: 140 } });
  const acc = accent || "#278BFF";
  return (
    <div style={{
      position: "absolute", left: x, top: y, width: w, height: h, zIndex: 14,
      background: panelColor ?? "#101013", border: "1px solid rgba(245,245,245,0.18)",
      boxSizing: "border-box", display: "flex", flexDirection: "column",
      opacity: Math.min(1, p), transform: `translateY(${(1 - Math.min(1, p)) * 14}px)`,
    }}>
      <div style={{
        height: 36, flex: "none", display: "flex", alignItems: "center", gap: 10, padding: "0 16px",
        borderBottom: "1px solid rgba(245,245,245,0.12)",
      }}>
        <span style={{ width: 9, height: 9, background: "#E51B2B", display: "inline-block" }} />
        <span style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 11.5, letterSpacing: "0.16em", color: "rgba(245,245,245,0.62)" }}>
          SLOT FOOTAGE — BELUM TERSEDIA
        </span>
        <span style={{ fontFamily: FONT.mono, fontSize: 11, letterSpacing: "0.12em", color: "rgba(245,245,245,0.45)", marginLeft: "auto" }}>{w} × {h}px</span>
      </div>
      <div style={{
        position: "relative", flex: 1, overflow: "hidden",
        border: `1.5px dashed ${acc}`, margin: 12,
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        gap: 8, padding: "14px 24px", boxSizing: "border-box", textAlign: "center",
      }}>
        <div style={{ fontFamily: FONT.display, fontWeight: 800, fontSize: Math.max(24, Math.min(34, w / 22)), lineHeight: 1.08, color: "#F5F5F5" }}>{label}</div>
        {brief ? <div style={{ fontFamily: FONT.body, fontWeight: 600, fontSize: 15.5, lineHeight: 1.35, color: "rgba(245,245,245,0.7)", maxWidth: w - 120 }}>{brief}</div> : null}
        {filename ? (
          <div style={{
            marginTop: 2, fontFamily: FONT.mono, fontWeight: 700, fontSize: 12, letterSpacing: "0.02em",
            color: "#F5F5F5", background: "rgba(39,139,255,0.14)", borderLeft: "3px solid #278BFF",
            padding: "6px 10px", lineHeight: 1.3, maxWidth: "100%",
          }}>{filename}</div>
        ) : null}
      </div>
    </div>
  );
}

/** Lapisan grade pemersatu (README §4C): vignette near-black + wash biru tipis di atas stack media, di bawah caption. Tanpa gradient. */
export function EXUnifiedGrade() {
  return (
    <div style={{
      position: "absolute", left: 0, right: 0, top: 0, bottom: 0, zIndex: 28, pointerEvents: "none",
      background: "rgba(39,139,255,0.04)", boxShadow: "inset 0 0 190px rgba(5,5,6,0.5)",
    }} />
  );
}

/** Plate arsip EXCODE: panel charcoal datar dengan strip header mono,
 * foto/data bernada dingin, atau video asli, atau slot menunggu berkas.
 * Menggantikan FootagePlate engine agar semua visual milik channel sendiri. */
export function EXFootagePlate({
  slug, chapterId, x = 60, y = 430, w = 960, h = 560, delay = 10,
  photo, label, note, accent, panelColor, zoomTo = 1.04, filename, placeholder,
}: {
  slug: string; chapterId: string; x?: number; y?: number; w?: number; h?: number; delay?: number;
  photo?: PremiumPhoto; label?: string; note?: string; accent?: string; panelColor?: string;
  zoomTo?: number; filename?: string; placeholder?: boolean; title?: string; description?: string; pan?: boolean;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 26, stiffness: 140 } });
  const file = footageFor(slug, chapterId);
  const expected = filename ?? `public/footage/${slug}/${chapterId}.mp4`;
  const acc = accent ?? "#278BFF";
  const localSrc = photo?.src && !isRemoteUrl(photo.src) ? photo.src : "";
  if (!file && (placeholder || !localSrc)) {
    return (
      <EXFootagePlaceholder
        x={x} y={y} w={w} h={h}
        label={label ?? ""}
        brief={note}
        filename={expected}
        accent={acc}
        panelColor={panelColor}
      />
    );
  }
  const sc = interpolate(frame, [delay, delay + 900], [1.0, zoomTo], clamp);
  return (
    <div style={{
      position: "absolute", left: x, top: y, width: w, height: h, zIndex: 14,
      background: panelColor ?? "#18181B", border: "1px solid rgba(245,245,245,0.18)",
      boxSizing: "border-box", display: "flex", flexDirection: "column",
      opacity: Math.min(1, p), transform: `translateY(${(1 - Math.min(1, p)) * 14}px)`,
    }}>
      <div style={{
        height: 36, flex: "none", display: "flex", alignItems: "center", gap: 10, padding: "0 16px",
        borderBottom: "1px solid rgba(245,245,245,0.12)",
      }}>
        <span style={{ width: 9, height: 9, background: "#E51B2B", display: "inline-block" }} />
        <span style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 11.5, letterSpacing: "0.16em", color: "rgba(245,245,245,0.72)" }}>
          {label ?? "FOOTAGE ASLI"}
        </span>
        <span style={{ marginLeft: "auto", fontFamily: FONT.mono, fontWeight: 700, fontSize: 11, letterSpacing: "0.16em", color: acc }}>
          {file ? "VIDEO" : "ARSIP"}
        </span>
      </div>
      <div style={{
        position: "relative", flex: 1, overflow: "hidden", background: "#09090B",
        margin: 10, marginTop: 10, border: "1px solid rgba(245,245,245,0.10)",
      }}>
        {file ? (
          <CoverVideo src={staticFile(file)} innerW={w - 22} innerH={h - 58} />
        ) : (
          <Img src={localSrc} style={{
            width: "100%", height: "100%", objectFit: "cover", objectPosition: photo!.position ?? "center",
            transform: `scale(${sc})`, filter: "contrast(1.06) brightness(0.9) saturate(0.82)",
          }} />
        )}
        {note ? (
          <div style={{
            position: "absolute", left: 0, bottom: h >= 1500 ? 110 : 0, maxWidth: h >= 1500 ? "55%" : w < 620 ? "52%" : "60%", padding: "9px 13px",
            background: "rgba(9,9,11,0.9)", borderTop: `2px solid ${acc}`,
            fontFamily: FONT.body, fontWeight: 600, fontSize: 14.5, lineHeight: 1.35, color: "#F5F5F5",
          }}>{note}</div>
        ) : null}
        <div style={{
          position: "absolute", right: 0, bottom: h >= 1500 ? 110 : 0, maxWidth: w < 620 ? "44%" : undefined, padding: "8px 12px",
          background: "rgba(9,9,11,0.9)", borderTop: "1px solid rgba(245,245,245,0.12)",
          fontFamily: FONT.mono, fontSize: 10.5, letterSpacing: "0.04em", color: "rgba(245,245,245,0.68)",
        }}>
          {file ? "FOOTAGE ASLI · EXCODE" : `${photo!.credit ?? "Wikimedia Commons"}${photo!.license ? ` · ${photo!.license}` : ""}`}
        </div>
      </div>
    </div>
  );
}
