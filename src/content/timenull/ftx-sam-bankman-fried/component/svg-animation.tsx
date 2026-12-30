import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import type { ArtDirection } from "../../../../remotion/premium/art-direction";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const fit = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);
const chapterShort = (s: string) => s.replace(/BAB\s*·\s*/i, "").trim();
const blockLabel = (s: string) => {
  const v = chapterShort(s).toUpperCase();
  return /DAKWAAN/.test(v) ? "7 DAKWAAN" : v;
};

const FTT_PATH = "M438 214 L464 210 L488 221 L512 226 L536 236 L560 231 L584 241 L604 245";

function Shell({ title, tag, dir, w, h, at = 16, children }: { title: string; tag: string; dir: ArtDirection; w: number; h: number; at?: number; children: React.ReactNode }) {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 26], [0, 1], clamp);
  return (
    <div style={{ width: w, height: h }}>
      <svg viewBox="0 0 640 360" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
        <rect x="1" y="1" width="638" height="358" fill={dir.panel} opacity={0.86 * p} />
        <rect x="1" y="1" width="638" height="358" fill="none" stroke={dir.ivory} strokeOpacity={0.22} opacity={p} />
        <text x="20" y="26" fontFamily={FONT.mono} fontWeight="700" fontSize="12" letterSpacing="0.1em" fill={dir.accent2} opacity={p}>{title}</text>
        <text x="620" y="26" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.1em" fill={dir.muted} opacity={0.9 * p}>{tag}</text>
        <g opacity={p}>{children}</g>
      </svg>
    </div>
  );
}

export function SvgAnimation({ c, chapter, dur, w, h, at = 16, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = Math.max(0, frame - at);
  const pop = (f: number) => Math.min(1, Math.max(0, spring({ frame: Math.max(0, frame - f), fps, config: { damping: 15, stiffness: 170 } })));

  const ms = (c.premiumChapters ?? c.milestones).slice(0, 5);
  const curIdx = chapter.id.startsWith("bab-")
    ? Math.min(ms.length - 1, Math.max(0, Number(chapter.id.slice(4)) - 1))
    : chapter.kind === "verdict" || chapter.kind === "aftermath"
      ? ms.length - 1
      : 0;
  const xs = ms.map((_, i) => 62 + i * (516 / Math.max(1, ms.length - 1)));
  const curX = xs[curIdx] ?? 62;

  const meta = fit(`${chapter.dateLabel} · ${chapter.headline}`.toUpperCase(), 54);
  const hl = chapter.highlight ?? [];
  const chips = (hl.length ? hl : ["dana pelanggan", "US$8 miliar"]).join(" · ").toUpperCase();

  const barT = interpolate(frame, [at + 20, at + 64], [0, 1], clamp);
  const chartT = interpolate(frame, [at + 26, at + 90], [0, 1], clamp);
  const defT = interpolate(frame, [at + 24, at + 80], [0, 1], clamp);
  const deficit = Math.round(defT * 8);
  const chipLabel = "ALAMEDA RESEARCH";

  const coin = (key: string, cx: number, cy: number, r: number, col: string, op = 1) => (
    <g key={key} opacity={op}>
      <circle cx={cx} cy={cy} r={r} fill={dir.panel} stroke={col} strokeWidth={1.8} />
      <circle cx={cx} cy={cy} r={r * 0.5} fill="none" stroke={col} strokeWidth={1.1} opacity={0.7} />
    </g>
  );

  return (
    <Shell title="FTX · NERACA YANG RUNTUH" tag={chapterShort(chapter.chapter).toUpperCase()} dir={dir} w={w} h={h} at={at}>
      <text x="20" y="45" fontFamily={FONT.mono} fontWeight="700" fontSize="11" letterSpacing="0.03em" fill={dir.ivory} opacity={0.9}>{meta}</text>
      <text x="620" y="45" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.05em" fill={dir.accent}>{fit(chips, 30)}</text>

      <rect x={32} y={94} width={134} height={96} rx={4} fill={dir.ink} stroke={dir.accent2} strokeWidth={2} />
      <text x={99} y={114} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize={11.5} letterSpacing="0.06em" fill={dir.accent2}>PELANGGAN</text>
      <text x={99} y={128} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize={10} fill={dir.muted}>DANA MASUK</text>
      {coin("stack-0", 77, 150, 8.5, dir.accent, 0.65)}
      {coin("stack-1", 99, 148, 8.5, dir.accent, 0.78)}
      {coin("stack-2", 121, 150, 8.5, dir.accent, 0.65)}
      {coin("row-0", 66, 168, 8.5, dir.accent2)}
      {coin("row-1", 88, 168, 8.5, dir.accent2)}
      {coin("row-2", 110, 168, 8.5, dir.accent2)}
      {coin("row-3", 132, 168, 8.5, dir.accent2)}

      <line x1={168} y1={166} x2={214} y2={166} stroke={dir.accent2} strokeWidth={5} opacity={0.22} />
      {[0, 1, 2].map((k) => {
        const u = (t * 0.045 + k / 3) % 1;
        return coin(`in-${k}`, 168 + u * 42, 166, 5, dir.accent2, Math.sin(u * Math.PI));
      })}
      <polygon points="211,161 218,166 211,171" fill={dir.accent2} opacity={0.85} />

      <rect x={224} y={68} width={148} height={128} rx={4} fill={dir.panel} fillOpacity={0.9} stroke={dir.accent} strokeWidth={2.4} />
      <text x={298} y={100} textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize={26} letterSpacing="0.04em" fill={dir.accent}>FTX</text>
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3].map((ci) => (
          <rect key={`${r}-${ci}`} x={258 + ci * 22} y={116 + r * 20} width={14} height={12} fill={dir.accent2} opacity={0.16 + 0.28 * (0.5 + 0.5 * Math.sin(frame * 0.09 + r * 1.3 + ci))} />
        ))
      )}
      <text x={298} y={184} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize={10} letterSpacing="0.06em" fill={dir.muted}>BURSA KRIPTO</text>

      <line x1={374} y1={146} x2={434} y2={146} stroke={dir.danger} strokeWidth={5} opacity={0.22} />
      {[0, 1, 2].map((k) => {
        const u = (t * 0.04 + k / 3) % 1;
        return coin(`out-${k}`, 377 + u * 51, 146, 5, k % 2 === 0 ? dir.danger : dir.accent2, Math.sin(u * Math.PI));
      })}
      <text x={403} y={130} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize={10} letterSpacing="0.06em" fill={dir.danger}>SISIPAN</text>

      <rect x={436} y={90} width={172} height={88} rx={4} fill={dir.ink} stroke={dir.danger} strokeWidth={2.2} />
      <text x={522} y={110} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize={11} letterSpacing="0.04em" fill={dir.danger}>{chipLabel}</text>
      <text x={522} y={124} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize={10} letterSpacing="0.04em" fill={dir.muted}>NERACA · 2 NOV 2022</text>
      <rect x={452} y={134} width={140} height={12} rx={2} fill={dir.panel} stroke={dir.muted} strokeOpacity={0.5} />
      <rect x={452} y={134} width={140 * 0.82 * barT} height={12} rx={2} fill={dir.danger} opacity={0.85} />
      <text x={452} y={164} fontFamily={FONT.mono} fontWeight="700" fontSize={10} letterSpacing="0.02em" fill={dir.accent2}>DIDOMINASI FTT</text>

      <path d="M282 196 L290 204 L286 208 L298 214 L308 206 L312 200 L310 196 Z" fill={dir.inkDeep} stroke={dir.danger} strokeWidth={1.2} opacity={0.8} />
      {[0, 1, 2].map((k) => {
        const v = (t * 0.05 + k / 3) % 1;
        return <circle key={`leak-${k}`} cx={290 + k * 9} cy={198 + v * 10} r={3.2} fill={dir.danger} opacity={(1 - v) * 0.8} />;
      })}
      <text x={298} y={222} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize={10} letterSpacing="0.05em" fill={dir.muted}>DITAKSIR KEKURANGAN DANA</text>
      <text x={298} y={248} textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize={24} fill={dir.danger}>{`US$${deficit} MILIAR`}</text>

      <text x={436} y={196} fontFamily={FONT.mono} fontWeight="700" fontSize={10} letterSpacing="0.04em" fill={dir.accent2}>HARGA TOKEN FTT</text>
      <line x1={438} y1={218} x2={604} y2={218} stroke={dir.muted} strokeWidth={1} opacity={0.18} />
      <line x1={438} y1={232} x2={604} y2={232} stroke={dir.muted} strokeWidth={1} opacity={0.18} />
      <path d={FTT_PATH} fill="none" stroke={dir.danger} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - chartT} />
      <circle cx={604} cy={245} r={4.5} fill={dir.danger} opacity={chartT} />
      <circle cx={604} cy={245} r={9} fill={dir.danger} opacity={0.16 * chartT} />

      <line x1={62} y1={300} x2={578} y2={300} stroke={dir.muted} strokeWidth={2} strokeDasharray="5 5" opacity={0.35} />
      {curIdx > 0 ? <line x1={62} y1={300} x2={curX} y2={300} stroke={dir.accent} strokeWidth={2.4} /> : null}
      {ms.map((m, i) => {
        const p = pop(at + 18 + i * 9);
        const x = xs[i] ?? 62;
        const cur = i === curIdx;
        return (
          <g key={m.chapter} opacity={p}>
            {cur ? (
              <rect x={x - 11} y={289} width={22} height={22} rx={4} fill="none" stroke={dir.danger} strokeWidth={1.6} opacity={0.35 + 0.3 * (0.5 + 0.5 * Math.sin(frame * 0.18))} />
            ) : null}
            <rect x={x - 7} y={293} width={14} height={14} rx={2} fill={cur ? dir.danger : dir.panel} stroke={cur ? dir.ivory : dir.accent} strokeWidth={2} />
            <text x={x} y={284} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize={10.5} fill={cur ? dir.danger : dir.muted}>{m.dateLabel.toUpperCase()}</text>
            <text x={x} y={324} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize={10.5} fill={cur ? dir.ivory : dir.accent2} opacity={cur ? 1 : 0.85}>{blockLabel(m.chapter)}</text>
          </g>
        );
      })}
      <text x={620} y={342} textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize={10} fill={dir.muted} opacity={0.8}>ILUSTRASI · BUKAN FOTO</text>
    </Shell>
  );
}
