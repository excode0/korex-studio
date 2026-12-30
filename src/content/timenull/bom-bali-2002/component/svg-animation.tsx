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
 * BESPOKE Bom Bali — garis waktu malam kejadian dari milestone kasus ini,
 * dua penanda lokasi nyata dari manifest (Jalan Legian & Monumen),
 * denyut peringatan di titik ledakan + angka narasi bab (count-up).
 * Posisi penanda skematis, diberi label eksplisit.
 */
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export function BomBaliDiagram({ c, chapter, dur, w, h, at = 16, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const analysis = React.useMemo(() => analyzeLite(c, chapter, dur), [c, chapter, dur]);
  const pop = (f: number) => Math.min(1, Math.max(0, spring({ frame: Math.max(0, frame - f), fps, config: { damping: 14, stiffness: 170 } })));
  const ms = (c.premiumChapters ?? c.milestones).slice(0, 5);
  const curIdx = chapter.id.startsWith("bab-") ? Number(chapter.id.slice(4)) - 1 : 0;
  const places = c.places.slice(0, 2);
  const pins = [
    { x: 180, y: 128, label: (places[0]?.label ?? "Jalan Legian").split(",")[0] },
    { x: 452, y: 128, label: (places[1]?.label ?? "Monumen").split(",")[0] },
  ];
  const pulse = ((frame - at) % 80) / 80;
  const big = analysis.numbers[0];
  return (
    <Shell title="BOM BALI — MALAM ITU & HARI SESUDAHNYA (SKEMATIS)" dir={dir} w={w} h={h} at={at}>
      <path d="M120 132 C240 104, 400 104, 452 128" fill="none" stroke={dir.danger} strokeWidth="2.4" strokeDasharray="420" strokeDashoffset={420 * (1 - interpolate(frame, [at + 30, at + 95], [0, 1], clamp))} />
      {pins.map((pin, i) => {
        const p = pop(at + 20 + i * 30);
        return (
          <g key={i} opacity={p}>
            <circle cx={pin.x} cy={pin.y} r={14 + pulse * (i === 0 ? 34 : 10)} fill="none" stroke={dir.danger} strokeWidth="1.8" opacity={Math.max(0, 0.7 - pulse * 0.6)} />
            <path d={`M${pin.x} ${pin.y + 26} C${pin.x - 13} ${pin.y + 6}, ${pin.x - 10} ${pin.y - 14}, ${pin.x} ${pin.y - 14} C${pin.x + 10} ${pin.y - 14}, ${pin.x + 13} ${pin.y + 6}, ${pin.x} ${pin.y + 26} Z`} fill={dir.danger} />
            <circle cx={pin.x} cy={pin.y - 3} r="4.5" fill="#0B0A12" />
            <text x={pin.x} y={pin.y + 48} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12.5" fill={dir.ivory}>{pin.label.toUpperCase().slice(0, 24)}</text>
          </g>
        );
      })}
      <line x1="56" y1="238" x2="584" y2="238" stroke="rgba(244,240,232,0.2)" strokeWidth="3" />
      {ms.map((m, i) => {
        const p = pop(at + 26 + i * 26);
        const isCur = i === curIdx;
        const x = 90 + i * 122;
        const col = isCur ? dir.danger : dir.accent;
        return (
          <g key={i} opacity={p}>
            <circle cx={x} cy="238" r={isCur ? 9 : 6} fill={isCur ? dir.danger : "#0B0A12"} stroke={col} strokeWidth="2.4" />
            <text x={x} y="218" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" fill={col}>{m.dateLabel.toUpperCase().slice(0, 16)}</text>
            <text x={x} y="266" textAnchor="middle" fontFamily={FONT.mono} fontSize="10.5" fill={dir.ivory}>{m.chapter.replace(/BAB\s*·\s*/i, "").slice(0, 18).toUpperCase()}</text>
          </g>
        );
      })}
      {big ? (
        <g opacity={pop(big.frame)}>
          <text x="320" y="322" textAnchor="middle" fontFamily={FONT.serif} fontSize="24" fill={dir.accent}>
            {big.display.replace(/\d[\d.,]*/, Math.round(interpolate(frame, [big.frame, big.frame + 45], [0, big.value], clamp)).toLocaleString("id-ID")).toUpperCase().slice(0, 26)}
          </text>
          <text x="320" y="344" textAnchor="middle" fontFamily={FONT.mono} fontSize="10" letterSpacing="0.14em" fill={dir.muted}>ANGKA SESUAI NARASI BAB INI</text>
        </g>
      ) : null}
    </Shell>
  );
}


export const SvgAnimation = BomBaliDiagram;
