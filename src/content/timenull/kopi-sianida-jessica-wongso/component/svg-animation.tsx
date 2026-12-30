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
 * BESPOKE Kopi Sianida — cangkir tampak atas khas kasus ini di kiri
 * (uap beranimasi, cincin racun menyala saat bukti lab muncul),
 * tangga proses forensik dari milestone kasus di kanan.
 * Semua label tanggal/judul dari milestone manifest ini.
 */
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export function KopiSianidaDiagram({ c, chapter, dur, w, h, at = 16, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const analysis = React.useMemo(() => analyzeLite(c, chapter, dur), [c, chapter, dur]);
  const pop = (f: number) => Math.min(1, Math.max(0, spring({ frame: Math.max(0, frame - f), fps, config: { damping: 15, stiffness: 165 } })));
  const ms = (c.premiumChapters ?? c.milestones).slice(0, 5);
  const curIdx = chapter.id.startsWith("bab-") ? Number(chapter.id.slice(4)) - 1 : 0;
  const labHit = analysis.entities.find((e) => /lab|sianida/i.test(e.label));
  const labP = labHit ? interpolate(frame, [labHit.frame, labHit.frame + 40], [0, 1], clamp) : interpolate(frame, [at + 90, at + 150], [0, 1], clamp);
  const cx = 178, cy = 200;
  return (
    <Shell title="KOPI DI CAFÉ OLIVIER — CANGKIR & PROSES FORENSIKNYA" dir={dir} w={w} h={h} at={at}>
      {/* uap */}
      {[0, 1, 2].map((i) => {
        const ph = ((frame - at + i * 17) % 54) / 54;
        return (
          <path key={i} d={`M${cx - 34 + i * 34} ${cy - 78} q${14 - ph * 10} ${-16 - ph * 14} ${26 - ph * 18} ${-30 - ph * 20}`} fill="none" stroke={dir.accent2} strokeWidth="2.4" opacity={Math.max(0, 0.75 - ph * 0.6)} />
        );
      })}
      {/* cincin racun menyala */}
      <circle cx={cx} cy={cy} r={104} fill="none" stroke={dir.danger} strokeWidth="2.2" strokeDasharray="650" strokeDashoffset={650 * (1 - labP)} opacity={labP} />
      <circle cx={cx} cy={cy} r="88" fill="rgba(244,240,232,0.05)" stroke={dir.paper} strokeWidth="2.4" opacity={pop(at + 14)} />
      <circle cx={cx} cy={cy} r="66" fill="#16131F" stroke={dir.accent} strokeWidth="2" opacity={pop(at + 20)} />
      <ellipse cx={cx - 20} cy={cy - 22} rx="26" ry="12" fill="rgba(244,240,232,0.16)" transform={`rotate(-24 ${cx - 20} ${cy - 22})`} />
      <path d={`M${cx + 82} ${cy - 26} q58 22 50 72 q-6 40 -52 40`} fill="none" stroke={dir.paper} strokeWidth="7" opacity={pop(at + 24) * 0.9} />
      <text x={cx} y={cy + 132} textAnchor="middle" fontFamily={FONT.mono} fontSize="11" letterSpacing="0.12em" fill={dir.danger} opacity={labP}>SIANIDA — TEMUAN LAB</text>
      <text x={cx} y={cy - 118} textAnchor="middle" fontFamily={FONT.mono} fontSize="10.5" letterSpacing="0.12em" fill={dir.muted}>CANGKIR — ILUSTRASI TAMPAK ATAS</text>
      {/* tangga forensik */}
      {ms.map((m, i) => {
        const p = pop(at + 22 + i * 32);
        const isCur = i === curIdx;
        const col = isCur ? dir.danger : dir.accent;
        const x = 356 + i * 18, y = 92 + i * 52;
        return (
          <g key={i} opacity={p}>
            <rect x={x} y={y - 24} width="248" height="44" fill={isCur ? "rgba(216,59,75,0.14)" : "rgba(10,13,18,0.8)"} stroke={col} strokeWidth={isCur ? 2.4 : 1.6} />
            <text x={x + 16} y={y - 4} fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={col}>{m.dateLabel.toUpperCase().slice(0, 24)}</text>
            <text x={x + 16} y={y + 13} fontFamily={FONT.mono} fontSize="11" fill={dir.ivory}>{m.chapter.replace(/BAB\s*·\s*/i, "").slice(0, 30).toUpperCase()}</text>
          </g>
        );
      })}
    </Shell>
  );
}


export const SvgAnimation = KopiSianidaDiagram;
