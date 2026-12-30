import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import type { ArtDirection } from "../../../../remotion/premium/art-direction";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const cut = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);

type ChapterLike = CustomDiagramProps["chapter"];

function Frame({ title, chapter, dir, w, h, at, children }: {
  title: string;
  chapter: ChapterLike;
  dir: ArtDirection;
  w: number;
  h: number;
  at: number;
  children: React.ReactNode;
}) {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 24], [0, 1], clamp);
  const tag = chapter.highlight.length ? chapter.highlight.join(" · ") : chapter.chapter;
  return (
    <div style={{ width: w, height: h }}>
      <svg viewBox="0 0 640 360" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
        <rect x="1" y="1" width="638" height="358" fill={dir.panel} fillOpacity={0.9 * p} stroke={dir.ivory} strokeOpacity={0.22 * p} />
        <rect x="10" y="10" width="620" height="340" fill="none" stroke={dir.muted} strokeOpacity={0.28 * p} />
        <text x="22" y="25" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" letterSpacing="0.1em" fill={dir.accent2} opacity={p}>{cut(title, 38)}</text>
        <text x="618" y="25" textAnchor="end" fontFamily={FONT.mono} fontSize="10.5" letterSpacing="0.06em" fill={dir.muted} opacity={p}>{cut(chapter.dateLabel.toUpperCase(), 26)}</text>
        <text x="22" y="45" fontFamily={FONT.serif} fontSize="15.5" fill={dir.ivory} opacity={p}>{cut(chapter.headline, 44)}</text>
        <text x="618" y="45" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" fill={dir.danger} opacity={p}>{cut(tag.toUpperCase(), 24)}</text>
        <text x="618" y="347" textAnchor="end" fontFamily={FONT.mono} fontSize="10" letterSpacing="0.12em" fill={dir.muted} opacity={0.75 * p}>ILUSTRASI</text>
        <g opacity={p}>{children}</g>
      </svg>
    </div>
  );
}

const VICTIMS = [
  { name: "NICHOLS", place: "BUCK'S ROW", x: 70, y: 250, lx: 84, ly: 242, anchor: "start" as const },
  { name: "CHAPMAN", place: "HANBURY ST", x: 140, y: 185, lx: 154, ly: 177, anchor: "start" as const },
  { name: "STRIDE", place: "BERNER ST", x: 250, y: 242, lx: 250, ly: 262, anchor: "middle" as const },
  { name: "EDDOWES", place: "MITRE SQ", x: 286, y: 150, lx: 286, ly: 132, anchor: "middle" as const },
  { name: "KELLY", place: "MILLER'S CT", x: 188, y: 100, lx: 188, ly: 84, anchor: "middle" as const },
];

function pointOnRoute(t: number) {
  const n = VICTIMS.length - 1;
  const p = Math.min(0.9999, Math.max(0, t)) * n;
  const seg = Math.min(n - 1, Math.floor(p));
  const local = p - seg;
  const a = VICTIMS[seg];
  const b = VICTIMS[seg + 1];
  return { x: a.x + (b.x - a.x) * local, y: a.y + (b.y - a.y) * local };
}

export function SvgAnimation({ c, chapter, dur, w, h, at = 16, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = (f: number) => Math.min(1, Math.max(0, spring({ frame: Math.max(0, frame - f), fps, config: { damping: 15, stiffness: 170 } })));
  const routeEnd = Math.max(at + 70, at + Math.min(300, Math.max(140, dur * 0.66)));
  const routeP = interpolate(frame, [at + 10, routeEnd], [0, 1], clamp);
  const route = VICTIMS.map((v, i) => `${i === 0 ? "M" : "L"}${v.x} ${v.y}`).join(" ");
  const marker = pointOnRoute(routeP);
  const active = Math.min(VICTIMS.length - 1, Math.floor(routeP * VICTIMS.length));
  const spacing = Math.min(46, Math.max(16, dur * 0.085));
  const sheetP = interpolate(frame, [at + 8, at + 36], [0, 1], clamp);
  const stampP = pop(at + Math.min(120, Math.max(50, dur * 0.4)));
  const notePad = cut(c.places[0]?.label ?? "Whitechapel", 28);
  const police = "METROPOLITAN POLICE · 1888";
  return (
    <Frame title="PETA WHITECHAPEL · 1888" chapter={chapter} dir={dir} w={w} h={h} at={at}>
      <rect x="20" y="54" width="326" height="244" fill={dir.inkDeep} fillOpacity={0.45} stroke={dir.muted} strokeOpacity={0.35} />
      <g stroke={dir.muted} strokeOpacity={0.24} strokeWidth="1">
        <path d="M20 128 H346 M20 184 H346 M20 236 H346 M92 62 V296 M168 62 V296 M250 62 V296 M316 62 V296" />
        <path d="M24 286 L344 204 M56 78 L288 294 M116 64 L332 252" strokeOpacity={0.16} />
      </g>
      <text x="30" y="71" fontFamily={FONT.mono} fontSize="10" letterSpacing="0.08em" fill={dir.accent2} opacity={0.85}>{cut(notePad.toUpperCase(), 24)}</text>

      <path d={route} fill="none" stroke={dir.accent} strokeWidth="1.6" strokeOpacity={0.35} strokeDasharray="4 6" />
      <path d={route} fill="none" stroke={dir.accent} strokeWidth="2.2" strokeOpacity={0.85} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - routeP)} />

      {VICTIMS.map((v, i) => {
        const p = pop(at + 18 + i * spacing);
        const label = `${v.name} · ${v.place}`;
        const lw = label.length * 5.8 + 10;
        const lx = v.anchor === "middle" ? v.lx - lw / 2 : v.lx - 5;
        const isActive = i === active && routeP > 0;
        return (
          <g key={v.name} opacity={p}>
            {isActive ? <circle cx={v.x} cy={v.y} r={13 + 3 * Math.sin((frame - at) * 0.16)} fill="none" stroke={dir.danger} strokeWidth="1.6" opacity={0.65} /> : null}
            <circle cx={v.x} cy={v.y} r={isActive ? 7 : 5.5} fill={isActive ? dir.danger : dir.inkDeep} stroke={isActive ? dir.ivory : dir.danger} strokeWidth="2" />
            <rect x={lx} y={v.ly - 10} width={lw} height={14} fill={dir.inkDeep} fillOpacity={0.72} />
            <text x={v.lx} y={v.ly} textAnchor={v.anchor} fontFamily={FONT.mono} fontWeight={isActive ? "700" : "500"} fontSize="10" fill={isActive ? dir.ivory : dir.accent2}>{label}</text>
          </g>
        );
      })}

      <circle cx={marker.x} cy={marker.y} r="10" fill="none" stroke={dir.accent2} strokeWidth="1.5" opacity={0.4} />
      <circle cx={marker.x} cy={marker.y} r="4.5" fill={dir.accent2} />
      <circle cx={marker.x} cy={marker.y} r="10" fill={dir.accent2} fillOpacity={0.12} />

      <text x="30" y="348" fontFamily={FONT.mono} fontSize="10" letterSpacing="0.08em" fill={dir.muted} opacity={0.85}>{police}</text>

      <text x="612" y="66" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" fill={dir.accent2} opacity={sheetP}>SURAT ‘DEAR BOSS’</text>
      <g opacity={sheetP} transform={`translate(0 ${10 * (1 - sheetP)}) rotate(-3 500 170)`}>
        <rect x="402" y="70" width="214" height="190" fill={dir.paper} fillOpacity={0.35} />
        <rect x="392" y="76" width="214" height="188" fill={dir.paper} fillOpacity={0.96} />
        <polygon points="606,76 606,96 586,76" fill={dir.paperInk} fillOpacity={0.18} />
        <text x="408" y="104" fontFamily={FONT.serif} fontSize="21" fill={dir.paperInk}>DEAR BOSS</text>
        <line x1="408" y1="112" x2="590" y2="112" stroke={dir.paperInk} strokeOpacity={0.35} strokeWidth="1.2" />
        <text x="408" y="127" fontFamily={FONT.mono} fontSize="10" letterSpacing="0.06em" fill={dir.paperInk} opacity={0.85}>LONDON · 25 SEP 1888</text>
        {[160, 142, 168, 132, 96].map((lw, i) => {
          const y = 142 + i * 14;
          const p = interpolate(frame, [at + 26 + i * 8, at + 48 + i * 8], [0, 1], clamp);
          return <line key={i} x1="408" y1={y} x2={408 + lw * p} y2={y} stroke={dir.paperInk} strokeOpacity={0.55} strokeWidth="2.2" strokeLinecap="round" />;
        })}
        <g opacity={stampP} transform={`rotate(-12 560 228) translate(560 228) scale(${0.72 + 0.28 * stampP}) translate(-560 -228)`}>
          <circle cx="560" cy="228" r="31" fill="none" stroke={dir.danger} strokeWidth="2.4" />
          <circle cx="560" cy="228" r="26" fill="none" stroke={dir.danger} strokeWidth="1" strokeDasharray="3 4" />
          <text x="560" y="225" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={dir.danger}>DICURIGAI</text>
          <text x="560" y="239" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={dir.danger}>PALSU</text>
        </g>
      </g>

      <text x="612" y="292" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={dir.accent2} opacity={pop(at + 70)}>137 TAHUN · 0 VONIS</text>
      <text x="612" y="308" textAnchor="end" fontFamily={FONT.mono} fontSize="10" fill={dir.muted} opacity={pop(at + 82)}>RATUSAN TERSANGKA</text>
      <text x="320" y="333" textAnchor="middle" fontFamily={FONT.mono} fontSize="10" letterSpacing="0.06em" fill={dir.ivory} opacity={0.82 * pop(at + 50)}>NICHOLS · CHAPMAN · STRIDE · EDDOWES · KELLY</text>
    </Frame>
  );
}
