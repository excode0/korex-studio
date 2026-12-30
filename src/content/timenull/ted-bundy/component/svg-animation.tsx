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
 * BESPOKE Bundy — poster buronan vertikal khas kasus ini: garis waktu
 * milestone (tanggal+judul asli) di kiri dengan bab berjalan membesar,
 * dua kartu bukti fisik dari manifest di kanan yang masuk bergantian.
 */
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export function BundyDiagram({ c, chapter, dur, w, h, at = 16, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const analysis = React.useMemo(() => analyzeLite(c, chapter, dur), [c, chapter, dur]);
  const pop = (f: number) => Math.min(1, Math.max(0, spring({ frame: Math.max(0, frame - f), fps, config: { damping: 15, stiffness: 165 } })));
  const ms = (c.premiumChapters ?? c.milestones).slice(0, 5);
  const curIdx = chapter.id.startsWith("bab-") ? Number(chapter.id.slice(4)) - 1 : 0;
  const prog = interpolate(frame, [at + 16, Math.max(at + 90, dur - 60)], [0, 1], clamp);
  const evHits = analysis.entities.filter((e) => e.kind === "bukti");
  const cards = (evHits.length ? evHits.map((e) => e.label) : c.evidence.map((e) => e.label)).slice(0, 2);
  return (
    <Shell title="BUNDY — LINIMASA PERISTIWA & BUKTI FISIKNYA" dir={dir} w={w} h={h} at={at}>
      <line x1="78" y1="66" x2="78" y2="318" stroke="rgba(244,240,232,0.18)" strokeWidth="3" />
      <line x1="78" y1="66" x2="78" y2={66 + 252 * prog} stroke={dir.danger} strokeWidth="3" />
      {ms.map((m, i) => {
        const p = pop(at + 18 + i * 30);
        const isCur = i === curIdx;
        const col = isCur ? dir.danger : dir.accent;
        const y = 86 + i * 52;
        return (
          <g key={i} opacity={p}>
            <rect x={78 - (isCur ? 9 : 6)} y={y - (isCur ? 9 : 6)} width={isCur ? 18 : 12} height={isCur ? 18 : 12} fill={isCur ? dir.danger : "#0B0A12"} stroke={col} strokeWidth="2.2" transform={`rotate(45 78 ${y})`} />
            <text x="102" y={y - 2} fontFamily={FONT.mono} fontWeight="700" fontSize="12.5" fill={col}>{m.dateLabel.toUpperCase().slice(0, 22)}</text>
            <text x="102" y={y + 15} fontFamily={FONT.mono} fontSize="11.5" fill={dir.ivory}>{m.chapter.replace(/BAB\s*·\s*/i, "").slice(0, 30).toUpperCase()}</text>
          </g>
        );
      })}
      {cards.map((label, i) => {
        const hit = evHits[i];
        const p = pop(hit ? hit.frame : at + 70 + i * 45);
        const x = 452, y = 96 + i * 118;
        const rot = i === 0 ? -3 : 2.5;
        return (
          <g key={i} opacity={p} transform={`rotate(${rot} ${x} ${y}) translate(0 ${(1 - p) * -22})`}>
            <rect x={x - 84} y={y - 40} width="168" height="96" fill={dir.paper} stroke="rgba(26,23,18,0.45)" strokeWidth="1.6" />
            <rect x={x - 68} y={y - 26} width="136" height="44" fill="rgba(26,23,18,0.3)" />
            <text x={x} y={y + 38} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" fill="#1A1712">{label.toUpperCase().slice(0, 24)}</text>
            <circle cx={x} cy={y - 38} r="7" fill={dir.danger} stroke={dir.paper} strokeWidth="1.6" />
          </g>
        );
      })}
      <text x="452" y="326" textAnchor="middle" fontFamily={FONT.mono} fontSize="10.5" letterSpacing="0.12em" fill={dir.muted}>KARTU BUKTI — LABEL DARI MANIFEST KASUS</text>
    </Shell>
  );
}


export const SvgAnimation = BundyDiagram;
