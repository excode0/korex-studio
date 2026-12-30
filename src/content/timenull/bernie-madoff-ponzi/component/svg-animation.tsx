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
 * BESPOKE Madoff — piramida Ponzi sebagai SKEMA MEKANISME (bukan org chart):
 * uang investor baru masuk di atas, keuntungan palsu dilaporkan di tengah,
 * selisih di bawah dinyatakan lewat angka yang diucapkan narasi bab ini.
 * Nama orangnya diambil dari cast kasus ini.
 */
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export function MadoffDiagram({ c, chapter, dur, w, h, at = 16, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const analysis = React.useMemo(() => analyzeLite(c, chapter, dur), [c, chapter, dur]);
  const pop = (f: number) => Math.min(1, Math.max(0, spring({ frame: Math.max(0, frame - f), fps, config: { damping: 15, stiffness: 165 } })));
  const flow = ((frame - at) % 90) / 90;
  const big = analysis.numbers.slice(0, 2);
  const layers = [
    { y: 74, wTop: 90, label: "UANG INVESTOR BARU MASUK", col: dir.accent },
    { y: 150, wTop: 200, label: "“KEUNTUNGAN” DILAPORKAN PALSU", col: dir.accent2 },
    { y: 226, wTop: 310, label: "SELISIH — KERUGIAN NYATA", col: dir.danger },
  ];
  return (
    <Shell title="MADOFF — SKEMA PONZI (MEKANISME, BUKAN STRUKTUR USAHA)" dir={dir} w={w} h={h} at={at}>
      {layers.map((L, i) => {
        const p = pop(at + 16 + i * 30);
        const cx = 320;
        const hgt = 62;
        const pts = `${cx - L.wTop / 2},${L.y} ${cx + L.wTop / 2},${L.y} ${cx + (L.wTop + 110) / 2},${L.y + hgt} ${cx - (L.wTop + 110) / 2},${L.y + hgt}`;
        return (
          <g key={i} opacity={p}>
            <polygon points={pts} fill="none" stroke={L.col} strokeWidth="2.2" />
            <text x={cx} y={i === 0 ? L.y - 10 : L.y + 38} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12.5" letterSpacing="0.08em" fill={L.col}>{L.label}</text>
          </g>
        );
      })}
      {/* panah sirkulasi */}
      <path d="M205 120 C150 170, 150 250, 215 300" fill="none" stroke={dir.danger} strokeWidth="2.6" strokeDasharray="5 7" opacity={0.85 * interpolate(frame, [at + 80, at + 110], [0, 1], clamp)} />
      <path d="M435 120 C490 170, 490 250, 425 300" fill="none" stroke={dir.accent} strokeWidth="2.6" strokeDasharray="5 7" opacity={0.85} />
      <circle cx={168 + Math.sin(flow * Math.PI * 2) * 6} cy={200 + Math.cos(flow * Math.PI * 2) * 70} r="6" fill={dir.danger} />
      <circle cx={472 - Math.sin(flow * Math.PI * 2) * 6} cy={200 - Math.cos(flow * Math.PI * 2) * 70} r="6" fill={dir.accent} />
      {big.map((n, i) => {
        const p = pop(n.frame);
        const count = interpolate(frame, [n.frame, n.frame + 45], [0, n.value], clamp);
        const shown = n.display.replace(/\d[\d.,]*/, Math.round(count).toLocaleString("id-ID"));
        return (
          <g key={i} opacity={p}>
            <text x={130 + i * 380} y={322} textAnchor="middle" fontFamily={FONT.serif} fontSize="21" fill={i === 0 ? dir.accent : dir.danger}>{shown.toUpperCase().slice(0, 20)}</text>
          </g>
        );
      })}
      <text x="320" y="346" textAnchor="middle" fontFamily={FONT.mono} fontSize="10.5" fill={dir.muted}>
        {c.cast.slice(0, 3).map((a) => a.label.split(/[,(]/)[0].trim()).join(" · ").toUpperCase().slice(0, 64)}
      </text>
    </Shell>
  );
}


export const SvgAnimation = MadoffDiagram;
