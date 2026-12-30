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
 * BESPOKE Zodiac — papan sandi kasus ini, bukan motif generik:
 * grid glif (ILUSTRASI, bukan sandi asli) yang terbongkar berurutan,
 * di samping hitungan sandi dari bukti manifest kasus ini (408/340/13/32)
 * dan satu lingkaran merah pada yang belum terpecahkan.
 */
const GLYPHS = ["∆", "◈", "▣", "⌘", "♆", "*", "†", "‡", "§", "¶", "Ω", "λ", "⊙", "⊕", "⌬", "✦", "☾", "♱", "↯", "⍟", "ᚱ", "ᚹ", "ᚦ", "ᛉ"];
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export function ZodiacDiagram({ c, chapter, dur, w, h, at = 16, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const analysis = React.useMemo(() => analyzeLite(c, chapter, dur), [c, chapter, dur]);
  const pop = (f: number) => Math.min(1, Math.max(0, spring({ frame: Math.max(0, frame - f), fps, config: { damping: 15, stiffness: 170 } })));
  const hot = interpolate(frame, [at + 85, at + 115], [0, 1], clamp);
  const counters = [
    { n: "408", label: "SANDI PERTAMA", solved: true },
    { n: "340", label: "TERPECAHKAN 2020", solved: true },
    { n: "13", label: "BELUM PECAH", solved: false },
    { n: "32", label: "BELUM PECAH", solved: false },
  ];
  const fromNarration = analysis.numbers.find((n) => n.value >= 100);
  return (
    <Shell title="ZODIAC — SANDI, SURAT & YANG BELUM TERUNGKAP" dir={dir} w={w} h={h} at={at}>
      {GLYPHS.map((g, i) => {
        const col = i % 8, row = Math.floor(i / 8);
        const x = 58 + col * 52, y = 92 + row * 62;
        const start = at + 14 + i * 4;
        const p = interpolate(frame, [start, start + 14], [0, 1], clamp);
        const scramble = frame > start && frame < start + 12;
        const shown = scramble ? GLYPHS[(i * 7 + Math.floor(frame / 3)) % GLYPHS.length] : g;
        const isHot = i === 13;
        const colr = isHot ? dir.danger : dir.accent;
        return (
          <g key={i} opacity={Math.max(0.15, p)}>
            {isHot ? <circle cx={x} cy={y - 10} r={13 + hot * 9} fill="none" stroke={dir.danger} strokeWidth="2.4" opacity={hot} /> : null}
            <text x={x} y={y} textAnchor="middle" fontFamily={FONT.mono} fontSize="26" fill={colr}>{shown}</text>
          </g>
        );
      })}
      <text x="30" y="316" fontFamily={FONT.mono} fontSize="11" letterSpacing="0.14em" fill={dir.muted}>GLIF DI ATAS ILUSTRASI — BUKAN SANDI ASLI ZODIAC</text>
      {counters.map((ct, i) => {
        const p = pop(at + 40 + i * 26);
        const x = 505, y = 84 + i * 70;
        const col = ct.solved ? dir.accent : dir.danger;
        return (
          <g key={i} opacity={p}>
            <rect x={x - 56} y={y - 28} width="112" height="56" fill="rgba(10,13,18,0.85)" stroke={col} strokeWidth="2" />
            <text x={x} y={y - 2} textAnchor="middle" fontFamily={FONT.serif} fontSize="23" fill={col}>{ct.n}</text>
            <text x={x} y={y + 17} textAnchor="middle" fontFamily={FONT.mono} fontSize="9" letterSpacing="0.08em" fill={dir.accent2}>{ct.label}</text>
          </g>
        );
      })}
      {fromNarration ? (
        <text x="505" y="330" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={dir.ivory} opacity={pop(fromNarration.frame)}>
          NARASI: {fromNarration.display.toUpperCase()}
        </text>
      ) : null}
    </Shell>
  );
}


export const SvgAnimation = ZodiacDiagram;
