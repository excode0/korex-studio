import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import type { ArtDirection } from "../../../../remotion/premium/art-direction";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

function Shell({ title, dir, w, h, at = 16, children }: { title: string; dir: ArtDirection; w: number; h: number; at?: number; children: React.ReactNode }) {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 28], [0, 1], clamp);
  return (
    <div style={{ width: w, height: h }}>
      <svg viewBox="0 0 640 360" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
        <rect x="1" y="1" width="638" height="358" fill={dir.panel} opacity={0.84 * p} />
        <rect x="1" y="1" width="638" height="358" fill="none" stroke={dir.ivory} strokeOpacity={0.22} opacity={p} />
        <text x="20" y="30" fontFamily={FONT.mono} fontWeight="700" fontSize="12" letterSpacing="0.12em" fill={dir.accent2} opacity={p}>{title}</text>
        <text x="620" y="30" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.14em" fill={dir.muted} opacity={0.85 * p}>ILUSTRASI</text>
        <g opacity={p}>{children}</g>
      </svg>
    </div>
  );
}

export function BostonMarathonBombingDiagram({ c, chapter, dur, w, h, at = 16, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const t = Math.max(0, frame - at);
  const ribbonEnd = at + Math.min(58, Math.max(34, dur * 0.3));
  const ribbonT = interpolate(frame, [at + 14, ribbonEnd], [0, 1], clamp);
  const street = (c.places[0]?.label ?? "Boylston Street, Boston").split(",")[0].toUpperCase();
  const chapterTag = chapter.chapter.replace(/BAB\s*·\s*/i, "").toUpperCase();
  const wave = (i: number) => {
    const r = 12 + ((t + i * 22) % 66);
    return { rx: r, ry: r * 0.38, o: Math.max(0, 0.85 - r / 72) };
  };
  const leftWin = Array.from({ length: 5 }, (_, r) =>
    Array.from({ length: 4 }, (_, ci) => (
      <rect key={`${r}-${ci}`} x={56 + ci * 28} y={120 + r * 22} width={16} height={12} fill={dir.accent2} opacity={0.16 + 0.16 * (0.5 + 0.5 * Math.sin(frame * 0.07 + r + ci))} />
    ))
  );
  const rightWin = Array.from({ length: 5 }, (_, r) =>
    Array.from({ length: 4 }, (_, ci) => (
      <rect key={`${r}-${ci}`} x={480 + ci * 28} y={110 + r * 23} width={16} height={12} fill={dir.accent2} opacity={0.16 + 0.16 * (0.5 + 0.5 * Math.sin(frame * 0.06 + r * 1.2 + ci))} />
    ))
  );
  const runners = [
    { off: 0.1, lane: -0.42 },
    { off: 0.43, lane: 0.1 },
    { off: 0.76, lane: 0.5 },
  ];
  return (
    <Shell title="BOYLSTON STREET — GARIS FINIS MARATON" dir={dir} w={w} h={h} at={at}>
      <rect x={44} y={108} width={128} height={132} fill={dir.ivory} fillOpacity={0.05} stroke={dir.accent} strokeWidth={2.5} />
      {leftWin}
      <rect x={468} y={92} width={128} height={148} fill={dir.ivory} fillOpacity={0.05} stroke={dir.accent} strokeWidth={2.5} />
      {rightWin}
      <line x1={44} y1={232} x2={172} y2={232} stroke={dir.accent} strokeWidth={2} opacity={0.4} />
      <line x1={468} y1={228} x2={596} y2={228} stroke={dir.accent} strokeWidth={2} opacity={0.4} />

      <polygon points="24,326 86,326 288,152 252,152" fill={dir.ivory} fillOpacity={0.04} stroke={dir.ivory} strokeOpacity={0.16} strokeWidth={1.5} />
      <polygon points="600,326 554,326 352,152 388,152" fill={dir.ivory} fillOpacity={0.04} stroke={dir.ivory} strokeOpacity={0.16} strokeWidth={1.5} />
      <polygon points="86,326 554,326 352,152 288,152" fill="rgba(6,8,12,0.6)" stroke={dir.ivory} strokeOpacity={0.26} strokeWidth={2} />
      <line x1={320} y1={322} x2={320} y2={154} stroke={dir.ivory} strokeOpacity={0.3} strokeWidth={2} strokeDasharray="12 12" />
      <line x1={320} y1={152} x2={210} y2={326} stroke={dir.ivory} strokeOpacity={0.14} strokeWidth={1.5} strokeDasharray="8 14" />
      <line x1={320} y1={152} x2={430} y2={326} stroke={dir.ivory} strokeOpacity={0.14} strokeWidth={1.5} strokeDasharray="8 14" />

      <text x="40" y="54" fontFamily={FONT.mono} fontWeight="700" fontSize="11" letterSpacing="0.08em" fill={dir.accent2}>15 APRIL 2013</text>
      <text x="40" y="90" fontFamily={FONT.display} fontWeight="800" fontSize="34" letterSpacing="0.02em" fill={dir.danger}>12 DETIK</text>
      <text x="40" y="102" fontFamily={FONT.mono} fontSize="10" letterSpacing="0.06em" fill={dir.muted}>DUA BOM PANCI PRESTO</text>
      <text x="600" y="60" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="15" letterSpacing="0.08em" fill={dir.accent2}>{street}</text>
      <text x="600" y="78" textAnchor="end" fontFamily={FONT.mono} fontSize="10" letterSpacing="0.08em" fill={dir.muted}>BOSTON, MASSACHUSETTS</text>
      <text x="320" y="54" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.1em" fill={dir.accent2} opacity={0.85}>{chapterTag}</text>

      {[{ x: 208, y: 296 }, { x: 444, y: 286 }].map((b, i) =>
        [0, 1, 2].map((k) => {
          const wv = wave(k);
          return <ellipse key={`${i}-${k}`} cx={b.x} cy={b.y} rx={wv.rx} ry={wv.ry} fill="none" stroke={dir.danger} strokeWidth={2} opacity={wv.o} />;
        })
      )}
      {[{ x: 208, y: 296 }, { x: 444, y: 286 }].map((b, i) => (
        <g key={i}>
          <polygon points={`${b.x},${b.y - 10} ${b.x + 9},${b.y} ${b.x},${b.y + 10} ${b.x - 9},${b.y}`} fill={dir.danger} />
          <circle cx={b.x} cy={b.y} r={3} fill={dir.panel} />
          <text x={b.x} y={b.y + (i === 0 ? 24 : 22)} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.08em" fill={dir.danger}>{i === 0 ? "BOM 1" : "BOM 2"}</text>
        </g>
      ))}

      {runners.map((rn, i) => {
        const u = (t * 0.0075 + rn.off) % 1;
        const y = 156 + Math.pow(u, 1.35) * 166;
        const halfw = 32 + u * 202;
        const x = 320 + rn.lane * halfw;
        const r = 2.4 + u * 5.6;
        return (
          <g key={i} opacity={0.85}>
            <ellipse cx={x} cy={y + r * 0.8} rx={r * 1.4} ry={r * 0.45} fill="rgba(6,8,12,0.55)" />
            <circle cx={x} cy={y} r={r} fill={i === 1 ? dir.accent : dir.accent2} />
          </g>
        );
      })}

      <rect x={224} y={190} width={192} height={24} fill={dir.ivory} fillOpacity={0.07} stroke={dir.accent2} strokeWidth={3} />
      <rect x={224} y={198} width={14} height={112} fill={dir.ivory} fillOpacity={0.08} stroke={dir.accent2} strokeWidth={2.5} />
      <rect x={402} y={198} width={14} height={112} fill={dir.ivory} fillOpacity={0.08} stroke={dir.accent2} strokeWidth={2.5} />
      <text x="320" y="207" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" letterSpacing="0.14em" fill={dir.accent2}>GARIS FINIS</text>
      <g transform={`translate(0 ${Math.sin(frame * 0.5) * 1.2})`}>
        <path d="M 238 250 Q 280 242 320 251 T 402 250" fill="none" stroke={dir.accent2} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ribbonT} />
      </g>
      <circle cx={238} cy={250} r={5} fill={dir.accent2} opacity={ribbonT} />
      <circle cx={402} cy={250} r={5} fill={dir.accent2} opacity={ribbonT} />

      <text x="20" y="348" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.06em" fill={dir.muted}>3 TEWAS · 264 TERLUKA</text>
      <text x="620" y="348" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.12em" fill={dir.accent2}>BOSTON STRONG</text>
    </Shell>
  );
}


export const SvgAnimation = BostonMarathonBombingDiagram;
