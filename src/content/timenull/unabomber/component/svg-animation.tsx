import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import type { ArtDirection } from "../../../../remotion/premium/art-direction";
import type { CaseSeed } from "../../../types";
import { captionChunks, type Chapter } from "../../../../lib/story";
import { chunkStarts } from "../../../../lib/timing";

/** Panel SVG lokal konten ini (kanvas 640x360), diisolasi di folder konten ini. */
function Shell({ title, dir, w, h, at = 16, children }: { title: string; dir: ArtDirection; w: number; h: number; at?: number; children: React.ReactNode }) {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 30], [0, 1], clamp);
  return (
    <div style={{ width: w, height: h }}>
      <svg viewBox="0 0 640 360" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
        <rect x="1" y="1" width="638" height="358" fill="rgba(6,8,12,0.72)" stroke="rgba(244,240,232,0.22)" opacity={p} />
        <text x="18" y="28" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" letterSpacing="0.12em" fill={dir.accent2} opacity={p}>{title}</text>
        <g opacity={p}>{children}</g>
      </svg>
    </div>
  );
}

/** Angka yang diucapkan bab ini + frame ucapannya (aux timing bersama caption). */
function localNumbers(chapter: Chapter, dur: number) {
  const starts = chunkStarts(chapter.lines, dur);
  const chunks = captionChunks(chapter.lines);
  const frameAt = (lineIdx: number, pos: number) => {
    if (lineIdx === 0) return 18;
    let acc = 0;
    for (let li = 0; li < lineIdx - 1; li++) acc += captionChunks([chapter.lines[li]]).length;
    const ci = Math.min(chunks.length - 1, acc + Math.max(0, captionChunks([chapter.lines[lineIdx - 1].slice(0, pos)]).length - 1));
    return starts[ci] ?? 18;
  };
  const out: Array<{ display: string; value: number; unit: string; context: string; frame: number }> = [];
  [chapter.headline, ...chapter.lines].forEach((text, li) => {
    const re = /(\d{1,3}(?:[.,]\d{3})+(?:,\d+)?|\d+(?:,\d+)?)\s*(tahun|hari|orang|jiwa|korban|juta|miliar|triliun|persen|%|kali|kasus|bulan|dolar|rupiah|rp)?/gi;
    let m: RegExpExecArray | null;
    while ((m = re.exec(text)) && out.length < 6) {
      const raw = m[1];
      if (/^\d{4}$/.test(raw) && Number(raw) >= 1700 && Number(raw) <= 2100 && !m[2]) continue;
      const value = Number(raw.replace(/\./g, "").replace(",", "."));
      if (!Number.isFinite(value) || value <= 0) continue;
      out.push({ display: m[0].trim().slice(0, 20), value, unit: (m[2] ?? "").toLowerCase(), context: text.slice(Math.max(0, m.index - 26), m.index).trim(), frame: frameAt(li, m.index) });
    }
  });
  return out;
}

/** Analisis ringan lokal: entitas dari cue bab ini + angka narasi. */
function analyzeLite(c: CaseSeed, chapter: Chapter, dur: number) {
  void c;
  const starts = chunkStarts(chapter.lines, dur);
  const entities = chapter.cues.map((cue) => {
    const a = cue.asset;
    return {
      label: a.label,
      short: a.label.split(/[,(\u2014\u2013]/)[0].trim() || a.label,
      kind: (a.kind === "dokumen" ? "bukti" : a.kind) as "tokoh" | "tempat" | "bukti",
      role: a.role,
      color: a.color || "",
      frame: cue.fromHeadline ? 18 : (starts[cue.chunkIndex] ?? 18),
      lineIndex: cue.lineIndex,
    };
  });
  return { entities, numbers: localNumbers(chapter, dur), dates: [] as Array<{ text: string; frame: number }> };
}

/**
 * BESPOKE Unabomber — kabin Montana (gambar garis) di kiri, dan katalog
 * serangan dari milestone kasus ini di kanan, diketik mesin-ketik:
 * carriage bar berjalan mengikuti progres narasi bab.
 */
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export function UnabomberDiagram({ c, chapter, dur, w, h, at = 16, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const analysis = React.useMemo(() => analyzeLite(c, chapter, dur), [c, chapter, dur]);
  const pop = (f: number) => Math.min(1, Math.max(0, spring({ frame: Math.max(0, frame - f), fps, config: { damping: 16, stiffness: 160 } })));
  const lineP = interpolate(frame, [at, at + 70], [0, 1], clamp);
  const dash = (len: number, p: number) => ({ strokeDasharray: len, strokeDashoffset: len * (1 - p) });
  const ms = (c.premiumChapters ?? c.milestones).slice(0, 5);
  const curIdx = chapter.id.startsWith("bab-") ? Number(chapter.id.slice(4)) - 1 : 0;
  const carriageX = 330 + interpolate(frame, [at + 20, Math.max(at + 80, dur - 70)], [0, 262], clamp);
  const manifesto = analysis.numbers.find((n) => n.unit.includes("kata") || n.value >= 10000);
  return (
    <Shell title="KACZYNSKI — KABIN, MANIFESTO & JEJAK SERANGAN" dir={dir} w={w} h={h} at={at}>
      {/* kabin */}
      <g opacity={lineP}>
        <path d="M70 250 L70 160 L145 112 L220 160 L220 250 Z" fill="rgba(244,240,232,0.04)" stroke={dir.ivory} strokeWidth="2.4" {...dash(560, lineP)} />
        <path d="M70 196 H220 M145 196 V250 M118 160 V196" fill="none" stroke={dir.accent2} strokeWidth="1.6" {...dash(300, lineP)} />
        <rect x="188" y="118" width="16" height="34" fill="none" stroke={dir.ivory} strokeWidth="2" {...dash(110, lineP)} />
        {[0, 1, 2].map((i) => {
          const sy = 108 - i * 14 - ((frame - at) % 26) * 0.4;
          return <path key={i} d={`M196 ${118 + i * 6} q10 ${-8 - i * 3} 22 ${-4 - i * 2}`} fill="none" stroke={dir.accent} strokeWidth="1.8" opacity={Math.max(0, 0.8 - (sy % 14) / 20 - i * 0.2)} transform={`translate(0 ${-((frame - at + i * 9) % 26) * 0.5})`} />;
        })}
        {[36, 52, 246, 262].map((x, i) => (
          <path key={i} d={`M${x} 250 L${x + 8} 196 L${x + 16} 250`} fill="none" stroke={dir.accent2} strokeWidth="2" opacity={0.8 * lineP} />
        ))}
        <line x1="40" y1="252" x2="290" y2="252" stroke={dir.muted} strokeWidth="1.4" strokeDasharray="10 8" opacity={lineP} />
        <text x="145" y="282" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" letterSpacing="0.12em" fill={dir.accent2}>KABIN LINCOLN, MONTANA — ILUSTRASI</text>
      </g>
      {/* katalog serangan */}
      <rect x="322" y="56" width="286" height="10" fill="rgba(244,240,232,0.12)" />
      <rect x={carriageX} y="50" width="10" height="22" fill={dir.danger} />
      {ms.map((m, i) => {
        const p = pop(at + 24 + i * 34);
        const isCur = i === curIdx;
        const col = isCur ? dir.danger : dir.accent;
        return (
          <g key={i} opacity={p}>
            <circle cx="338" cy={104 + i * 44} r={isCur ? 8 : 5} fill={isCur ? dir.danger : dir.accent} />
            <text x="356" y={100 + i * 44} fontFamily={FONT.mono} fontWeight="700" fontSize="12.5" fill={col}>{m.dateLabel.toUpperCase().slice(0, 20)}</text>
            <text x="356" y={118 + i * 44} fontFamily={FONT.mono} fontSize="11.5" fill={dir.ivory}>{m.chapter.replace(/BAB\s*·\s*/i, "").slice(0, 30).toUpperCase()}</text>
          </g>
        );
      })}
      {manifesto ? (
        <text x="470" y="336" textAnchor="middle" fontFamily={FONT.mono} fontSize="12" fill={dir.accent} opacity={pop(manifesto.frame)}>
          MANIFESTO ±{manifesto.display.toUpperCase()}
        </text>
      ) : (
        <text x="470" y="336" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={dir.muted}>“INDUSTRIAL SOCIETY AND ITS FUTURE” — 1995</text>
      )}
    </Shell>
  );
}


export const SvgAnimation = UnabomberDiagram;
