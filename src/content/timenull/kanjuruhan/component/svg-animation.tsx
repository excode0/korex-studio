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
 * BESPOKE Kanjuruhan — denah tribun stadion skematis khas kasus ini:
 * lapangan di tengah, cincin tribun, dan penanda dari bukti kasus
 * (Putusan TGIPF, larangan FIFA soal gas air mata) + angka korban
 * yang diucapkan narasi. Label eksplisit: skema, bukan denah faktual.
 */
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export function KanjuruhanDiagram({ c, chapter, dur, w, h, at = 16, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const analysis = React.useMemo(() => analyzeLite(c, chapter, dur), [c, chapter, dur]);
  const pop = (f: number) => Math.min(1, Math.max(0, spring({ frame: Math.max(0, frame - f), fps, config: { damping: 15, stiffness: 165 } })));
  const sweep = ((frame - at) % 120) / 120;
  const big = analysis.numbers.find((n) => n.unit.includes("korban") || n.value >= 100);
  const cx = 250, cy = 195;
  const rings = [78, 118, 158];
  const evidence = analysis.entities.filter((e) => e.kind === "bukti");
  const restEvidence = c.evidence.filter((e) => !evidence.some((hit) => hit.label === e.label));
  const evCards = [
    ...evidence.map((e) => ({ label: e.short, frame: e.frame })),
    ...restEvidence.map((e, i) => ({ label: e.label.split(/[,(]/)[0].trim(), frame: at + 70 + i * 45 })),
  ].slice(0, 2);
  return (
    <Shell title="KANJURUHAN — TRIBUN & BUKTI KASUS (SKEMA)" dir={dir} w={w} h={h} at={at}>
      {rings.map((r, i) => {
        const p = interpolate(frame, [at + 10 + i * 14, at + 50 + i * 14], [0, 1], clamp);
        return (
          <g key={i} opacity={p * 0.9}>
            <ellipse cx={cx} cy={cy} rx={r * 1.55} ry={r * 0.82} fill="none" stroke={i === 1 ? dir.danger : dir.accent} strokeWidth="2" transform={`rotate(-4 ${cx} ${cy})`} />
            {[0, 1, 2, 3, 4, 5].map((s) => {
              const a = (s / 6) * Math.PI * 2 - 0.5;
              return <circle key={s} cx={cx + Math.cos(a) * r * 1.55} cy={cy + Math.sin(a) * r * 0.82} r="3" fill={dir.accent2} opacity={0.7 * p} />;
            })}
          </g>
        );
      })}
      <rect x={cx - 88} y={cy - 34} width="176" height="68" fill="rgba(217,180,74,0.14)" stroke={dir.accent} strokeWidth="2" transform={`rotate(-4 ${cx} ${cy})`} opacity={pop(at + 30)} />
      <line x1={cx - 88} y1={cy} x2={cx + 88} y2={cy} stroke={dir.accent} strokeWidth="1.4" opacity={0.7 * pop(at + 30)} transform={`rotate(-4 ${cx} ${cy})`} />
      <text x={cx} y={cy + 5} textAnchor="middle" fontFamily={FONT.mono} fontSize="11" letterSpacing="0.14em" fill={dir.ivory} opacity={pop(at + 34)}>LAPANGAN</text>
      {/* sapuan gas (animasi khas): kabut menyapu tribun bawah */}
      <ellipse cx={cx + (sweep - 0.5) * 120} cy={cy + 92} rx={120 - sweep * 40} ry="26" fill={dir.accent2} opacity={0.16 + sweep * 0.1} />
      <text x={cx} y={cy + 128} textAnchor="middle" fontFamily={FONT.mono} fontSize="10.5" letterSpacing="0.12em" fill={dir.accent2}>SKEMA — BUKAN DENAH FAKTUAL STADION</text>
      {evCards.map((card, i) => {
        const label = card.label;
        const p = pop(card.frame);
        const x = 470, y = 92 + i * 86;
        return (
          <g key={i} opacity={p}>
            <rect x={x - 76} y={y - 30} width="152" height="60" fill="rgba(10,13,18,0.88)" stroke={i === 0 ? dir.danger : dir.accent} strokeWidth="2" />
            <text x={x} y={y - 2} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={dir.ivory}>
              {label.toUpperCase().slice(0, 18)}
            </text>
            <text x={x} y={y + 16} textAnchor="middle" fontFamily={FONT.mono} fontSize="9.5" letterSpacing="0.12em" fill={dir.accent2}>BUKTI KASUS</text>
          </g>
        );
      })}
      {big ? (
        <g opacity={pop(big.frame)}>
          <text x="470" y="296" textAnchor="middle" fontFamily={FONT.serif} fontSize="26" fill={dir.danger}>
            {big.display.replace(/\d[\d.,]*/, Math.round(interpolate(frame, [big.frame, big.frame + 45], [0, big.value], clamp)).toLocaleString("id-ID")).toUpperCase().slice(0, 22)}
          </text>
          <text x="470" y="320" textAnchor="middle" fontFamily={FONT.mono} fontSize="10" letterSpacing="0.12em" fill={dir.muted}>SESUAI NARASI BAB INI</text>
        </g>
      ) : null}
    </Shell>
  );
}


export const SvgAnimation = KanjuruhanDiagram;
