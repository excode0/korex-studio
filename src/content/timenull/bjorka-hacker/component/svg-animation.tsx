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
 * BESPOKE Bjorka — jendela terminal forum: baris-baris "log" adalah
 * milestone kasus ini sendiri (tanggal + judul bab), muncul seperti
 * ketikan baris demi baris; angka kebocoran dari bukti/narasi di samping.
 */
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export function BjorkaDiagram({ c, chapter, dur, w, h, at = 16, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const analysis = React.useMemo(() => analyzeLite(c, chapter, dur), [c, chapter, dur]);
  const pop = (f: number) => Math.min(1, Math.max(0, spring({ frame: Math.max(0, frame - f), fps, config: { damping: 18, stiffness: 150 } })));
  const ms = (c.premiumChapters ?? c.milestones).slice(0, 5);
  const curIdx = chapter.id.startsWith("bab-") ? Number(chapter.id.slice(4)) - 1 : 0;
  const blink = Math.floor(frame / 14) % 2 === 0;
  const big = analysis.numbers.find((n) => n.value >= 1000) ?? analysis.numbers[0];
  return (
    <Shell title="BJORKA — LOG PERISTIWA (DARI KRONOLOGI KASUS INI)" dir={dir} w={w} h={h} at={at}>
      <rect x="44" y="52" width="400" height={36 + ms.length * 42} fill="rgba(6,8,12,0.92)" stroke={dir.accent} strokeWidth="1.8" />
      <line x1="44" y1="84" x2="444" y2="84" stroke={dir.accent} strokeWidth="1.2" opacity={0.6} />
      {[0, 1, 2].map((i) => <circle key={i} cx={66 + i * 20} cy="68" r="5" fill={i === 0 ? dir.danger : dir.accent2} opacity={0.85} />)}
      <text x="130" y="72" fontFamily={FONT.mono} fontSize="11" letterSpacing="0.12em" fill={dir.accent2}>~/kasus — kronologi publik</text>
      {ms.map((m, i) => {
        const f = at + 22 + i * 36;
        const p = interpolate(frame, [f, f + 16], [0, 1], clamp);
        const isCur = i === curIdx;
        const col = isCur ? dir.danger : dir.accent;
        return (
          <g key={i} opacity={p}>
            <text x="62" y={116 + i * 42} fontFamily={FONT.mono} fontSize="13" fill={dir.accent2}>{">"}</text>
            <text x="84" y={116 + i * 42} fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={col}>{m.dateLabel.toUpperCase().slice(0, 18)}</text>
            <text x="84" y={134 + i * 42} fontFamily={FONT.mono} fontSize="12" fill={dir.ivory}>{m.chapter.replace(/BAB\s*·\s*/i, "").slice(0, 34).toUpperCase()}</text>
            {isCur && blink ? <rect x="420" y={104 + i * 42} width="10" height="16" fill={dir.danger} /> : null}
          </g>
        );
      })}
      {big ? (
        <g opacity={pop(big.frame)}>
          <text x="538" y="150" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" letterSpacing="0.14em" fill={dir.accent2}>SKALA MENURUT NARASI</text>
          <text x="538" y="196" textAnchor="middle" fontFamily={FONT.serif} fontSize="30" fill={dir.accent}>
            {big.display.replace(/\d[\d.,]*/, Math.round(interpolate(frame, [big.frame, big.frame + 45], [0, big.value], clamp)).toLocaleString("id-ID")).toUpperCase().slice(0, 22)}
          </text>
          <text x="538" y="224" textAnchor="middle" fontFamily={FONT.mono} fontSize="10.5" fill={dir.muted}>{big.context.toUpperCase().slice(-30)}</text>
        </g>
      ) : null}
      <text x="538" y="300" textAnchor="middle" fontFamily={FONT.mono} fontSize="10.5" letterSpacing="0.1em" fill={dir.accent2}>
        {c.evidence[0] ? c.evidence[0].label.toUpperCase().slice(0, 30) : ""}
      </text>
    </Shell>
  );
}


export const SvgAnimation = BjorkaDiagram;
