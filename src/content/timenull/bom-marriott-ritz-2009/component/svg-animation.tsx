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

export function BomMarriottRitz2009Diagram({ c, chapter, dur, w, h, at = 16, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const t = Math.max(0, frame - at);
  const clockEnd = at + Math.min(72, Math.max(42, dur * 0.34));
  const clockT = interpolate(frame, [at + 6, clockEnd], [0, 1], clamp);
  const eased = 1 - Math.pow(1 - clockT, 3);
  const minuteAng = -90 + eased * 1002;
  const hourAng = -90 + 210 + eased * 23.5;
  const names = (c.places.length >= 2 ? c.places.map((p) => p.label) : ["JW Marriott Jakarta", "Ritz-Carlton Jakarta"]).map((s) => s.replace(/ Jakarta$/i, "").toUpperCase());
  const chapterTag = chapter.chapter.replace(/BAB\s*·\s*/i, "").toUpperCase();
  const shake = interpolate(frame, [at + 34, at + 56], [0, 1], clamp) * 1.7;
  const shakeX = Math.sin(frame * 1.7) * shake;
  const shakeY = Math.cos(frame * 2.2) * shake * 0.6;
  const ring = (i: number) => {
    const r = 14 + ((t + i * 27) % 80);
    return { r, o: Math.max(0, 0.75 - r / 108) };
  };
  const ticks = Array.from({ length: 12 }, (_, i) => i * 30);
  const towers = [
    { x: 102, y: 104, w: 150, h: 184, cols: 5, rows: 8 },
    { x: 388, y: 122, w: 150, h: 162, cols: 5, rows: 7 },
  ];
  const blast = [{ x: 177, y: 288 }, { x: 463, y: 288 }];
  const windowsFor = (tw: (typeof towers)[number]) =>
    Array.from({ length: tw.rows }, (_, r) =>
      Array.from({ length: tw.cols }, (_, ci) => {
        const wx = tw.x + 15 + ci * 26;
        const wy = tw.y + 16 + r * 21;
        const glow = 0.16 + 0.3 * (0.5 + 0.5 * Math.sin(frame * 0.08 + r * 0.9 + ci * 1.3 + tw.x));
        return <rect key={`${r}-${ci}`} x={wx} y={wy} width={16} height={12} fill={dir.accent2} opacity={glow} />;
      })
    );
  const cup = (cx: number, key: string) => (
    <g key={key} transform={`translate(${shakeX} ${shakeY})`}>
      <ellipse cx={cx} cy={311} rx={22} ry={5} fill="none" stroke={dir.accent2} strokeWidth={2} opacity={0.75} />
      <path d={`M ${cx - 12} 290 L ${cx - 9} 307 Q ${cx} 312 ${cx + 9} 307 L ${cx + 12} 290 Z`} fill={dir.ivory} fillOpacity={0.12} stroke={dir.accent2} strokeWidth={2.2} />
      <path d={`M ${cx + 12} 294 Q ${cx + 22} 298 ${cx + 12} 304`} fill="none" stroke={dir.accent2} strokeWidth={2} />
      <path d={`M ${cx - 5} 286 Q ${cx - 8} 279 ${cx - 4} 273`} fill="none" stroke={dir.accent2} strokeWidth={1.6} opacity={0.45} />
      <path d={`M ${cx + 4} 285 Q ${cx + 1} 278 ${cx + 5} 272`} fill="none" stroke={dir.accent2} strokeWidth={1.6} opacity={0.35} />
    </g>
  );
  return (
    <Shell title="MEGA KUNINGAN — DUA HOTEL, DUA LEDAKAN" dir={dir} w={w} h={h} at={at}>
      <text x="20" y="54" fontFamily={FONT.mono} fontWeight="700" fontSize="13" letterSpacing="0.06em" fill={dir.accent2}>17 JULI 2009</text>
      <text x="20" y="70" fontFamily={FONT.mono} fontSize="10" letterSpacing="0.08em" fill={dir.muted}>JAKARTA · JUMAT PAGI</text>
      <text x="620" y="52" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.1em" fill={dir.accent2}>{chapterTag}</text>
      <text x="620" y="68" textAnchor="end" fontFamily={FONT.mono} fontSize="10" letterSpacing="0.06em" fill={dir.muted}>9 TEWAS · 53 LUKA</text>

      <line x1={177} y1={104} x2={177} y2={82} stroke={dir.accent2} strokeWidth={2.5} />
      <circle cx={177} cy={80} r={3.5} fill={dir.danger} opacity={0.4 + 0.6 * Math.abs(Math.sin(frame * 0.12))} />
      <line x1={463} y1={122} x2={463} y2={104} stroke={dir.accent2} strokeWidth={2.5} />
      <circle cx={463} cy={102} r={3.5} fill={dir.accent2} opacity={0.5 + 0.4 * Math.abs(Math.sin(frame * 0.1 + 1))} />

      {towers.map((tw, i) => (
        <g key={i}>
          <rect x={tw.x} y={tw.y} width={tw.w} height={tw.h} fill={dir.ivory} fillOpacity={0.06} stroke={dir.accent} strokeWidth={3} />
          <line x1={tw.x} y1={tw.y + 8} x2={tw.x + tw.w} y2={tw.y + 8} stroke={dir.accent} strokeWidth={2} opacity={0.5} />
          {windowsFor(tw)}
        </g>
      ))}

      <g>
        <circle cx={320} cy={94} r={44} fill={dir.panel} fillOpacity={0.92} stroke={dir.accent2} strokeWidth={3.5} />
        <circle cx={320} cy={94} r={37} fill="none" stroke={dir.accent2} strokeWidth={1} opacity={0.35} />
        {ticks.map((d, i) => (
          <line key={i} x1={320} y1={56} x2={320} y2={i % 3 === 0 ? 63 : 59} stroke={i % 3 === 0 ? dir.accent2 : dir.muted} strokeWidth={i % 3 === 0 ? 2.4 : 1.2} transform={`rotate(${d} 320 94)`} />
        ))}
        <line x1={320} y1={94} x2={320} y2={68} stroke={dir.ivory} strokeWidth={3.5} strokeLinecap="round" transform={`rotate(${hourAng} 320 94)`} />
        <line x1={320} y1={94} x2={320} y2={58} stroke={dir.danger} strokeWidth={2.4} strokeLinecap="round" transform={`rotate(${minuteAng} 320 94)`} />
        <circle cx={320} cy={94} r={4} fill={dir.accent2} />
      </g>
      <text x="320" y="166" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="26" fill={dir.accent2}>07.47</text>
      <text x="320" y="182" textAnchor="middle" fontFamily={FONT.mono} fontSize="10" letterSpacing="0.16em" fill={dir.muted}>JUMAT</text>

      <line x1={48} y1={288} x2={592} y2={288} stroke={dir.ivory} strokeOpacity={0.2} strokeWidth={2} />
      <path d="M 177 288 Q 320 206 463 288" fill="none" stroke={dir.accent2} strokeWidth={1.8} strokeDasharray="7 7" strokeDashoffset={-t * 0.9} opacity={0.55} />
      <text x="320" y="241" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" letterSpacing="0.16em" fill={dir.accent2}>7 MENIT</text>

      {blast.map((b, i) =>
        [0, 1, 2].map((k) => {
          const rg = ring(k);
          return <ellipse key={`${i}-${k}`} cx={b.x} cy={b.y} rx={rg.r} ry={rg.r * 0.24} fill="none" stroke={dir.danger} strokeWidth={2} opacity={rg.o} />;
        })
      )}
      {blast.map((b, i) => (
        <g key={`m-${i}`}>
          <polygon points={`${b.x},${b.y - 10} ${b.x + 9},${b.y} ${b.x},${b.y + 10} ${b.x - 9},${b.y}`} fill={dir.danger} />
          <circle cx={b.x} cy={b.y} r={3} fill={dir.panel} />
        </g>
      ))}

      <rect x={40} y={312} width={560} height={42} fill={dir.ivory} fillOpacity={0.05} stroke={dir.ivory} strokeOpacity={0.22} strokeWidth={1.5} />
      <line x1={48} y1={314} x2={592} y2={314} stroke={dir.accent2} strokeWidth={3} opacity={0.55} />
      {cup(244, "cup-a")}
      {cup(396, "cup-b")}
      <ellipse cx={320} cy={315} rx={34} ry={8} fill={dir.ivory} fillOpacity={0.08} stroke={dir.accent2} strokeWidth={2} />
      <ellipse cx={320} cy={314} rx={22} ry={4.5} fill="none" stroke={dir.accent2} strokeWidth={1.4} opacity={0.6} />

      {names.map((n, i) => (
        <text key={i} x={i === 0 ? 177 : 463} y={303} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" letterSpacing="0.05em" fill={dir.accent2}>{n}</text>
      ))}
    </Shell>
  );
}


export const SvgAnimation = BomMarriottRitz2009Diagram;
