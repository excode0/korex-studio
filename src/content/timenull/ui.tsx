import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { ArtDirection } from "../../remotion/premium/art-direction";
import { FONT } from "../../remotion/premium/tokens";
import { CoverVideo, footageFor, type PremiumPhoto } from "../../remotion/premium/primitives";
import { captionChunks, captionLines, type Chapter } from "../../lib/story";
import { chunkIndexAt, chunkStarts } from "../../lib/timing";
import { isRemoteUrl } from "../../lib/asset-url";

/**
 * UI KIT CHANNEL TIME NULL — noir berkas kasus sinematik.
 * Hitam pekat + ungu, tipografi serif terpusat, cincin waktu di latar,
 * catatan mesin-tik di kertas dossier lavender, bingkai bukti gelap.
 * Tidak memakai warna di luar hitam/ungu (kertas dossier memakai lavender netral).
 */

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Reveal masuk khas Time Null (fade + naik halus) — pengganti animasi generik engine. */
export function TNReveal({ at = 12, style, children }: {
  at?: number; style?: React.CSSProperties; children: React.ReactNode;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < at) return null;
  const p = spring({ frame: Math.max(0, frame - at), fps, config: { damping: 26, stiffness: 110 } });
  return (
    <div style={{
      ...style,
      opacity: Math.min(1, p),
      transform: `${style?.transform ?? ""} translateY(${(1 - Math.min(1, p)) * 16}px)`.trim(),
    }}>{children}</div>
  );
}

export function TNBg({ dir }: { dir: ArtDirection; tone?: "deep" | "ink" }) {
  const ticks = Array.from({ length: 36 }, (_, i) => i * 10);
  return (
    <AbsoluteFill style={{ background: dir.inkDeep, overflow: "hidden" }}>
      <svg width="100%" height="100%" viewBox="0 0 1080 1920" preserveAspectRatio="none" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <pattern id="tn-grain" width="160" height="160" patternUnits="userSpaceOnUse">
            <circle cx="14" cy="22" r="1.1" fill={dir.ivory} fillOpacity="0.09" />
            <circle cx="84" cy="64" r="0.9" fill={dir.ivory} fillOpacity="0.07" />
            <circle cx="132" cy="118" r="1.2" fill={dir.ivory} fillOpacity="0.08" />
            <circle cx="52" cy="140" r="0.8" fill={dir.accent2} fillOpacity="0.12" />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill="url(#tn-grain)" />
        {/* cincin waktu di balik headline — motif khas Time Null */}
        <g transform="translate(540 320)" fill="none" stroke={dir.accent}>
          <circle r="330" strokeOpacity="0.16" strokeWidth="1.4" />
          <circle r="360" strokeOpacity="0.08" strokeWidth="1" strokeDasharray="2 12" />
          {ticks.map((deg) => (
            <line
              key={deg}
              x1="0" y1="-330" x2="0" y2={deg % 30 === 0 ? -352 : -342}
              strokeOpacity={deg % 30 === 0 ? 0.34 : 0.18}
              strokeWidth="1.4"
              transform={`rotate(${deg})`}
            />
          ))}
        </g>
        <g fill="none" stroke={dir.accent}>
          <circle cx="1090" cy="1560" r="330" strokeOpacity="0.12" strokeWidth="1.2" />
          <circle cx="-20" cy="1680" r="260" strokeOpacity="0.1" strokeWidth="1.2" />
        </g>
        <line x1="70" y1="122" x2="1010" y2="122" stroke={dir.ivory} strokeOpacity="0.08" strokeWidth="1" />
      </svg>
    </AbsoluteFill>
  );
}

/** Meta berkas terpusat + garis progres tipis di bawah header. */
export function TNMeta({ dir, left, right, sub, index, total, dur }: {
  dir: ArtDirection; left: string; right: string; sub?: string; index: number; total: number; dur: number;
}) {
  const frame = useCurrentFrame();
  const p = (index + frame / Math.max(1, dur)) / Math.max(1, total);
  return (
    <>
      <div style={{
        position: "absolute", top: 46, left: 70, right: 70, zIndex: 40,
        display: "flex", justifyContent: "space-between", alignItems: "flex-start",
        fontFamily: FONT.mono, fontSize: 13, letterSpacing: "0.16em",
      }}>
        <div style={{ color: dir.muted, maxWidth: 340 }}>
          <span style={{ color: dir.accent2, fontWeight: 700, letterSpacing: "0.22em" }}>TIME NULL</span>
          <span style={{ color: dir.muted }}> / {left}</span>
        </div>
        <div style={{ textAlign: "right", maxWidth: 340 }}>
          <div style={{ color: dir.ivory, fontWeight: 700 }}>{right}</div>
          {sub ? <div style={{ marginTop: 5, fontSize: 11, color: dir.muted, lineHeight: 1.35 }}>{sub}</div> : null}
        </div>
      </div>
      <div style={{
        position: "absolute", top: 46, left: 0, right: 0, textAlign: "center", zIndex: 40,
        fontFamily: FONT.mono, fontWeight: 700, fontSize: 13, letterSpacing: "0.24em", color: dir.accent,
      }}>
        BERKAS {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </div>
      <div style={{ position: "absolute", top: 96, left: 70, right: 70, height: 2, background: "rgba(242,239,233,0.10)", zIndex: 40 }}>
        <div style={{ width: `${Math.min(100, Math.max(0, p * 100))}%`, height: "100%", background: dir.accent }} />
      </div>
    </>
  );
}

export function TNKicker({ dir, y = 154, children }: { dir: ArtDirection; y?: number; children: React.ReactNode }) {
  const frame = useCurrentFrame();
  const op = interpolate(frame, [4, 16], [0, 1], clamp);
  return (
    <div style={{
      position: "absolute", left: 0, right: 0, top: y, zIndex: 22, opacity: op,
      display: "flex", justifyContent: "center", alignItems: "center", gap: 14,
      fontFamily: FONT.mono, fontWeight: 700, fontSize: 14.5, letterSpacing: "0.26em", color: dir.accent2,
    }}>
      <span style={{ width: 34, height: 1, background: dir.accent, opacity: 0.65 }} />
      <span>{children}</span>
      <span style={{ width: 34, height: 1, background: dir.accent, opacity: 0.65 }} />
    </div>
  );
}

export function TNHeadline({ dir, y = 194, size = 64, children }: { dir: ArtDirection; y?: number; size?: number; children: React.ReactNode }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 26, stiffness: 100 } });
  return (
    <div style={{
      position: "absolute", left: 80, right: 80, top: y, zIndex: 22, textAlign: "center",
      fontFamily: FONT.serif, fontWeight: 400, fontSize: size, lineHeight: 1.05, color: dir.ivory,
      opacity: Math.min(1, p), transform: `translateY(${(1 - Math.min(1, p)) * 20}px)`,
    }}>{children}</div>
  );
}

/** Bingkai bukti sinematik: gelap, garis rambut, bayangan ungu tipis. */
export function TNPanel({ dir, children, style }: { dir: ArtDirection; children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{
      position: "relative", height: "100%", background: "#0D0B16",
      border: "1px solid rgba(242,239,233,0.16)",
      boxShadow: "10px 10px 0 rgba(155,123,240,0.22)", padding: 12, boxSizing: "border-box", ...style,
    }}>{children}</div>
  );
}

/** Catatan lapangan: lembar kertas dossier lavender, mesin tik, ditempel miring tipis. */
export function TNChips({ dir, top, rows, left = 70, width = 560, rotate = -1.1 }: {
  dir: ArtDirection; top: number; rows: { lines: string[]; starts: number[] };
  left?: number; width?: number; rotate?: number;
}) {
  return (
    <div style={{
      position: "absolute", left, top, width, zIndex: 22,
      background: dir.paper, color: dir.paperInk, padding: "16px 24px 18px", boxSizing: "border-box",
      boxShadow: "10px 10px 0 rgba(155,123,240,0.34)", borderTop: `6px solid ${dir.accent}`,
      transform: `rotate(${rotate}deg)`,
    }}>
      <div style={{
        fontFamily: FONT.mono, fontWeight: 700, fontSize: 11.5, letterSpacing: "0.24em",
        color: "rgba(25,22,32,0.58)", marginBottom: 8,
      }}>
        CATATAN
      </div>
      {rows.lines.map((line, i) => {
        const at = Math.max(24, rows.starts[i] ?? i * 40);
        return <Note key={i} at={at} n={i + 1} dir={dir}>{line}</Note>;
      })}
    </div>
  );
}

function Note({ at, n, dir, children }: { at: number; n: number; dir: ArtDirection; children: React.ReactNode }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < at) return null;
  const p = spring({ frame: frame - at, fps, config: { damping: 26, stiffness: 120 } });
  return (
    <div style={{
      display: "flex", gap: 14, alignItems: "baseline",
      marginTop: n > 1 ? 10 : 0, padding: n > 1 ? "10px 0 2px" : "2px 0 4px",
      borderBottom: "1px dashed rgba(25,22,32,0.22)",
      opacity: Math.min(1, p), transform: `translateY(${(1 - Math.min(1, p)) * 8}px)`,
    }}>
      <span style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 13, color: dir.accent }}>
        {String(n).padStart(2, "0")}
      </span>
      <span style={{ fontFamily: FONT.mono, fontWeight: 500, fontSize: 19.5, lineHeight: 1.32, color: dir.paperInk }}>{children}</span>
    </div>
  );
}

/** Baris narasi bernomor gaya berkas (dipakai di kertas vonis / daftar gelap). */
export function TNNumbered({ dir, rows, dark = true, size = 29 }: {
  dir: ArtDirection; rows: { lines: string[]; starts: number[] }; dark?: boolean; size?: number;
}) {
  return (
    <div>
      {rows.lines.map((line, i) => (
        <Row key={i} at={Math.max(14, rows.starts[i] ?? i * 40)} dark={dark}>
          <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 15, color: dark ? dir.accent2 : dir.accent, minWidth: 30 }}>
            {String(i + 1).padStart(2, "0")}
          </div>
          <div style={{ fontFamily: dark ? FONT.serif : FONT.mono, fontWeight: dark ? 400 : 500, fontSize: size, lineHeight: 1.3, color: dark ? dir.ivory : dir.paperInk }}>{line}</div>
        </Row>
      ))}
    </div>
  );
}

function Row({ at, dark, children }: { at: number; dark: boolean; children: React.ReactNode }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < at) return null;
  const p = spring({ frame: frame - at, fps, config: { damping: 26, stiffness: 120 } });
  return (
    <div style={{
      display: "flex", gap: 16, alignItems: "baseline", marginTop: at > 20 ? 16 : 0,
      opacity: Math.min(1, p), transform: `translateY(${(1 - Math.min(1, p)) * 10}px)`,
      borderBottom: dark ? "1px solid rgba(242,239,233,0.12)" : "1px dashed rgba(25,22,32,0.22)",
      paddingBottom: dark ? 10 : 8,
    }}>{children}</div>
  );
}

/** Bingkai diagram arsip 720×360: dasar gelap, cincin waktu ungu, label berkas. */
export function TNDiagramShell({ dir, title, note, w, h, at = 10, children }: {
  dir: ArtDirection; title: string; note: string; w: number; h: number; at?: number; children: React.ReactNode;
}) {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 18], [0, 1], clamp);
  return (
    <div style={{ width: w, height: h }}>
      <svg viewBox="0 0 720 360" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
        <rect x="0" y="0" width="720" height="360" fill={dir.inkDeep} opacity={p} />
        <rect x="0" y="0" width="720" height="360" fill="none" stroke={dir.ivory} strokeOpacity="0.12" opacity={p} />
        <rect x="0" y="0" width="720" height="4" fill={dir.accent} opacity={p * 0.85} />
        <g fill="none" stroke={dir.accent} opacity={p}>
          <circle cx="672" cy="330" r="150" strokeOpacity="0.14" strokeWidth="1.4" />
          <circle cx="672" cy="330" r="96" strokeOpacity="0.10" strokeWidth="1" />
        </g>
        <text x="26" y="36" fontFamily={FONT.mono} fontWeight="700" fontSize="14" letterSpacing="0.16em" fill={dir.accent2} opacity={p}>{title}</text>
        <text x="694" y="36" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" letterSpacing="0.1em" fill={dir.muted} opacity={p}>{note}</text>
        <line x1="26" y1="50" x2="694" y2="50" stroke={dir.ivory} strokeOpacity="0.12" opacity={p} />
        <text x="26" y="350" fontFamily={FONT.mono} fontSize="9.5" letterSpacing="0.2em" fill={dir.muted} opacity={p * 0.75}>TIME NULL · BEYOND TIME. BEYOND REALITY.</text>
        <g opacity={p}>{children}</g>
      </svg>
    </div>
  );
}

/** Caption VO Time Null: blok gelap terpusat, serif, 1–2 baris seimbang. */
export function TNCaption({ dir, chapter, dur, bottom = 170, maxWidth = 800 }: {
  dir: ArtDirection; chapter: Chapter; dur: number; bottom?: number; maxWidth?: number;
}) {
  const frame = useCurrentFrame();
  const chunks = captionChunks(chapter.lines);
  const ci = chunkIndexAt(chapter.lines, dur, frame);
  const lines = captionLines(chunks[ci] ?? "", 30);
  const size = lines.length > 1 ? 25 : 30;
  return (
    <div style={{ position: "absolute", left: (1080 - maxWidth) / 2, bottom, width: maxWidth, zIndex: 30 }}>
      <div style={{
        position: "relative", display: "flex", alignItems: "center", justifyContent: "center",
        background: "rgba(8,7,14,0.84)", padding: "10px 22px 11px", overflow: "hidden",
        borderTop: `2px solid ${dir.accent}`, borderBottom: "1px solid rgba(242,239,233,0.10)",
      }}>
        <div style={{
          textAlign: "center", fontFamily: FONT.serif, fontSize: size, lineHeight: 1.2,
          color: dir.ivory,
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

/** Placeholder footage ukuran slot asli — gaya berkas arsip Time Null. */
export function TNFootagePlaceholder({ x, y, w, h, label, brief, filename, accent, panelColor }: {
  x: number; y: number; w: number; h: number; label: string; brief?: string; filename?: string; accent: string; panelColor?: string;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 26, stiffness: 110 } });
  return (
    <div style={{
      position: "absolute", left: x, top: y, width: w, height: h, zIndex: 14,
      background: panelColor ?? "#0D0B16", border: "1px solid rgba(242,239,233,0.16)",
      boxShadow: "10px 10px 0 rgba(155,123,240,0.24)", padding: 14, boxSizing: "border-box",
      opacity: Math.min(1, p), transform: `translateY(${(1 - Math.min(1, p)) * 18}px)`,
    }}>
      <div style={{
        position: "relative", width: "100%", height: "100%", overflow: "hidden",
        border: "1.5px dashed rgba(242,239,233,0.32)", background: "rgba(242,239,233,0.03)",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        gap: 10, padding: 22, boxSizing: "border-box", textAlign: "center",
      }}>
        <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 12, letterSpacing: "0.22em", color: accent }}>
          SLOT FOOTAGE — BELUM TERSEDIA
        </div>
        <div style={{ fontFamily: FONT.mono, fontSize: 11, letterSpacing: "0.14em", color: "rgba(242,239,233,0.55)" }}>{w} × {h}px</div>
        <div style={{ fontFamily: FONT.serif, fontSize: Math.max(24, Math.min(38, w / 16)), lineHeight: 1.12, color: "#F2EFE9" }}>{label}</div>
        {brief ? <div style={{ fontFamily: FONT.body, fontWeight: 600, fontSize: 17, lineHeight: 1.35, color: "rgba(242,239,233,0.72)", maxWidth: w - 90 }}>{brief}</div> : null}
        {filename ? (
          <div style={{
            marginTop: 4, fontFamily: FONT.mono, fontWeight: 700, fontSize: 12, letterSpacing: "0.03em",
            color: "#07060C", background: accent, padding: "7px 12px", lineHeight: 1.35, maxWidth: "100%",
          }}>{filename}</div>
        ) : null}
      </div>
    </div>
  );
}

/** Lapisan grade pemersatu (README §5C): vignette ink + wash ungu tipis di atas stack media, di bawah caption. Tanpa gradient. */
export function TNUnifiedGrade() {
  return (
    <div style={{
      position: "absolute", left: 0, right: 0, top: 0, bottom: 0, zIndex: 28, pointerEvents: "none",
      background: "rgba(155,123,240,0.045)", boxShadow: "inset 0 0 190px rgba(7,6,12,0.55)",
    }} />
  );
}

/** Plate arsip TIME NULL: bingkai gelap bergaris rambut, bayangan ungu,
 * foto arsip bernada noir, atau video asli, atau slot menunggu berkas.
 * Menggantikan FootagePlate engine agar semua visual milik channel sendiri. */
export function TNFootagePlate({
  slug, chapterId, x = 70, y = 430, w = 940, h = 560, delay = 10,
  photo, label, note, accent, panelColor, zoomTo = 1.06, filename,
}: {
  slug: string; chapterId: string; x?: number; y?: number; w?: number; h?: number; delay?: number;
  photo?: PremiumPhoto; label?: string; note?: string; accent?: string; panelColor?: string;
  zoomTo?: number; filename?: string; title?: string; description?: string; pan?: boolean;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 26, stiffness: 110 } });
  const file = footageFor(slug, chapterId);
  const expected = filename ?? `public/footage/${slug}/${chapterId}.mp4`;
  const sc = interpolate(frame, [delay, delay + 900], [1.0, zoomTo], clamp);
  const acc = accent ?? "#9B7BF0";
  const frameStyle: React.CSSProperties = {
    position: "absolute", left: x, top: y, width: w, height: h, zIndex: 14,
    background: panelColor ?? "#0D0B16", border: "1px solid rgba(242,239,233,0.18)",
    boxShadow: "8px 8px 0 rgba(155,123,240,0.22)", boxSizing: "border-box", overflow: "hidden",
    opacity: Math.min(1, p), transform: `translateY(${(1 - Math.min(1, p)) * 16}px)`,
  };
  const tag = (text: string, pos: React.CSSProperties) => (
    <div style={{
      position: "absolute", fontFamily: FONT.mono, fontWeight: 700, fontSize: 11.5,
      letterSpacing: "0.16em", color: "#F2EFE9", background: "rgba(7,6,12,0.86)",
      padding: "7px 12px", borderLeft: `3px solid ${acc}`, lineHeight: 1.3, ...pos,
    }}>{text}</div>
  );
  if (file) {
    return (
      <div style={frameStyle}>
        <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", background: "#050408" }}>
          <CoverVideo src={staticFile(file)} innerW={w} innerH={h} />
          {label ? tag(label, { left: 14, top: 14 }) : null}
          {tag("FOOTAGE ASLI · ARSIP", { right: 14, bottom: h >= 1500 ? 110 : 14 })}
        </div>
      </div>
    );
  }
  const photoSrc = photo?.src && !isRemoteUrl(photo.src) ? photo.src : "";
  if (photoSrc && photo) {
    const src = photoSrc;
    return (
      <div style={frameStyle}>
        <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", background: "#050408" }}>
          <Img src={src} style={{
            width: "100%", height: "100%", objectFit: "cover", objectPosition: photo.position ?? "center",
            transform: `scale(${sc})`, filter: "grayscale(0.72) contrast(1.1) brightness(0.8)",
          }} />
          <div style={{ position: "absolute", inset: 0, background: "rgba(22,14,48,0.28)", pointerEvents: "none" }} />
          <div style={{ position: "absolute", inset: 0, boxShadow: "inset 0 0 110px 26px rgba(4,3,10,0.62)", pointerEvents: "none" }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 4, background: acc }} />
          {label ? tag(label, { left: 14, top: 16 }) : null}
          {note ? (
            <div style={{
              position: "absolute", left: 14, bottom: h >= 1500 ? 110 : 14, maxWidth: w < 620 ? "52%" : "60%", padding: "8px 12px",
              background: "rgba(7,6,12,0.88)", borderLeft: `3px solid ${acc}`,
              fontFamily: FONT.serif, fontSize: 15, lineHeight: 1.35, color: "rgba(242,239,233,0.88)",
            }}>{note}</div>
          ) : null}
          <div style={{
            position: "absolute", right: 14, bottom: h >= 1500 ? 110 : 14, maxWidth: w < 620 ? "42%" : "38%", textAlign: "right",
            padding: "7px 11px", background: "rgba(7,6,12,0.88)",
            fontFamily: FONT.mono, fontSize: 10.5, letterSpacing: "0.05em", color: "rgba(242,239,233,0.72)",
          }}>
            {photo.credit ?? "Wikimedia Commons"}{photo.license ? ` · ${photo.license}` : ""}
          </div>
        </div>
      </div>
    );
  }
  return (
    <div style={frameStyle}>
      <div style={{
        position: "relative", width: "100%", height: "100%", overflow: "hidden",
        border: "1.5px dashed rgba(242,239,233,0.32)", background: "rgba(242,239,233,0.03)",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        gap: 10, padding: 22, boxSizing: "border-box", textAlign: "center",
      }}>
        <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 12, letterSpacing: "0.22em", color: acc }}>
          ARSIP MENUNGGU BERKAS
        </div>
        <div style={{ fontFamily: FONT.serif, fontSize: Math.max(24, Math.min(38, w / 16)), lineHeight: 1.12, color: "#F2EFE9" }}>{label}</div>
        {note ? <div style={{ fontFamily: FONT.mono, fontSize: 15, lineHeight: 1.4, color: "rgba(242,239,233,0.68)", maxWidth: w - 90 }}>{note}</div> : null}
        <div style={{
          marginTop: 4, fontFamily: FONT.mono, fontWeight: 700, fontSize: 11.5, letterSpacing: "0.03em",
          color: "#07060C", background: acc, padding: "7px 12px", lineHeight: 1.35, maxWidth: "100%",
        }}>{expected}</div>
      </div>
    </div>
  );
}
