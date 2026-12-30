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

export function BreivikUtoya2011Diagram({ c, chapter, dur, w, h, at = 16, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const t = Math.max(0, frame - at);
  const cityDraw = interpolate(frame, [at + 2, at + 42], [0, 1], clamp);
  const isl = interpolate(frame, [at + 12, at + 60], [0, 1], clamp);
  const ferryEnd = at + Math.min(150, Math.max(90, dur * 0.45));
  const ferryT = interpolate(frame, [at + 20, ferryEnd], [0, 1], clamp);
  const ferryX = 340 + ferryT * 172;
  const ferryY = 312 - ferryT * 28 + Math.sin(frame * 0.18) * 1.8;
  const osloPlace = (c.places.find((p) => /Oslo/i.test(p.label))?.label ?? "Kompleks Pemerintah Oslo").toUpperCase();
  const utoyaPlace = (c.places.find((p) => /Utøya/i.test(p.label))?.label ?? "Pulau Utøya, Norwegia").toUpperCase();
  const chapterTag = chapter.chapter.replace(/BAB\s*·\s*/i, "").toUpperCase();
  const ring = (i: number) => {
    const r = 10 + ((t + i * 20) % 58);
    return { rx: r, ry: r * 0.34, o: Math.max(0, 0.8 - r / 68) };
  };
  const wavePath = (y0: number, amp: number, phase: number) => {
    let d = `M 324 ${y0}`;
    for (let x = 336; x <= 620; x += 14) {
      d += ` L ${x} ${(y0 + Math.sin((x + phase) * 0.07) * amp).toFixed(1)}`;
    }
    return d;
  };
  const towerWin = Array.from({ length: 5 }, (_, r) =>
    Array.from({ length: 3 }, (_, ci) => (
      <rect key={`${r}-${ci}`} x={88 + ci * 20} y={160 + r * 20} width={12} height={12} fill={dir.accent2} opacity={(0.24 + 0.3 * (0.5 + 0.5 * Math.sin(frame * 0.07 + r + ci))) * cityDraw} />
    ))
  );
  const midWin = Array.from({ length: 2 }, (_, r) =>
    Array.from({ length: 3 }, (_, ci) => (
      <rect key={`${r}-${ci}`} x={158 + ci * 20} y={204 + r * 18} width={12} height={12} fill={dir.accent2} opacity={0.22 * cityDraw} />
    ))
  );
  const rightWin = Array.from({ length: 3 }, (_, r) =>
    Array.from({ length: 2 }, (_, ci) => (
      <rect key={`${r}-${ci}`} x={242 + ci * 20} y={184 + r * 22} width={12} height={12} fill={dir.accent2} opacity={0.22 * cityDraw} />
    ))
  );
  const trees = [
    { x: 398, y: 236, s: 0.9 },
    { x: 422, y: 226, s: 1.0 },
    { x: 454, y: 218, s: 1.1 },
    { x: 488, y: 226, s: 0.9 },
    { x: 522, y: 238, s: 0.85 },
    { x: 556, y: 250, s: 0.8 },
  ];
  return (
    <Shell title="22 JULI 2011 — OSLO & UTOYA" dir={dir} w={w} h={h} at={at}>
      <text x="310" y="52" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.08em" fill={dir.accent2} opacity={0.85}>{chapterTag}</text>
      <text x="620" y="52" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="11" letterSpacing="0.14em" fill={dir.accent2}>NORWEGIA</text>
      <line x1={320} y1={64} x2={320} y2={340} stroke={dir.ivory} strokeOpacity={0.2} strokeWidth={1.5} strokeDasharray="6 8" />

      <text x="36" y="78" fontFamily={FONT.display} fontWeight="800" fontSize="22" letterSpacing="0.04em" fill={dir.accent2}>OSLO</text>
      <text x="36" y="114" fontFamily={FONT.display} fontWeight="800" fontSize="34" fill={dir.danger}>15.25</text>
      <text x="36" y="130" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.12em" fill={dir.muted}>BOM MOBIL</text>
      <text x="36" y="144" fontFamily={FONT.mono} fontSize="10" letterSpacing="0.04em" fill={dir.muted}>{osloPlace}</text>

      <rect x={24} y={268} width={288} height={58} fill={dir.ivory} fillOpacity={0.04} />
      <line x1={24} y1={268} x2={312} y2={268} stroke={dir.ivory} strokeOpacity={0.24} strokeWidth={2} />
      <path d="M 38 268 V 214 H 80 V 268" fill={dir.ivory} fillOpacity={0.06} stroke={dir.accent} strokeWidth={2.5} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - cityDraw} />
      <path d="M 78 268 V 148 H 146 V 268" fill={dir.ivory} fillOpacity={0.06} stroke={dir.accent} strokeWidth={3} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - cityDraw} />
      <path d="M 146 268 V 192 H 228 V 268" fill={dir.ivory} fillOpacity={0.06} stroke={dir.accent} strokeWidth={2.5} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - cityDraw} />
      <path d="M 228 268 V 170 H 296 V 268" fill={dir.ivory} fillOpacity={0.06} stroke={dir.accent} strokeWidth={2.5} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - cityDraw} />
      {towerWin}
      {midWin}
      {rightWin}
      <rect x={53} y={226} width={12} height={12} fill={dir.accent2} opacity={0.22 * cityDraw} />
      <rect x={53} y={244} width={12} height={12} fill={dir.accent2} opacity={0.22 * cityDraw} />

      <rect x={146} y={252} width={36} height={12} rx={2} fill={dir.accent2} opacity={0.75} />
      <rect x={154} y={244} width={18} height={8} rx={2} fill={dir.accent2} opacity={0.55} />
      <circle cx={154} cy={264} r={4} fill={dir.panel} stroke={dir.accent2} strokeWidth={2} />
      <circle cx={174} cy={264} r={4} fill={dir.panel} stroke={dir.accent2} strokeWidth={2} />
      {[0, 1, 2].map((k) => {
        const rg = ring(k);
        return <ellipse key={k} cx={198} cy={266} rx={rg.rx} ry={rg.ry} fill="none" stroke={dir.danger} strokeWidth={2} opacity={rg.o} />;
      })}
      <polygon points="198,256 207,266 198,276 189,266" fill={dir.danger} />
      <circle cx={198} cy={266} r={3} fill={dir.panel} />

      <text x="462" y="78" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="22" letterSpacing="0.04em" fill={dir.accent2}>UTØYA</text>
      <text x="462" y="98" textAnchor="middle" fontFamily={FONT.mono} fontSize="10" letterSpacing="0.04em" fill={dir.muted}>{utoyaPlace}</text>
      <text x="462" y="114" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.1em" fill={dir.accent2} opacity={0.8}>KEMAH MUSIM PANAS</text>

      <rect x={324} y={262} width={296} height={80} fill={dir.muted} opacity={0.14} />
      <path d={wavePath(292, 2.5, frame * 1.4)} fill="none" stroke={dir.accent2} strokeWidth={1.6} opacity={0.45} />
      <path d={wavePath(310, 3, frame * 1.1 + 30)} fill="none" stroke={dir.accent2} strokeWidth={1.6} opacity={0.35} />
      <path d={wavePath(326, 2.5, frame * 1.6 + 60)} fill="none" stroke={dir.accent2} strokeWidth={1.6} opacity={0.28} />

      <path d="M 330 268 Q 344 248 372 238 Q 398 212 436 208 Q 472 200 506 216 Q 548 226 584 248 Q 604 256 616 268 Z" fill={dir.ivory} fillOpacity={0.08 * isl} stroke={dir.accent2} strokeWidth={3} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - isl} />
      {trees.map((tr, i) => (
        <g key={i} opacity={isl}>
          <line x1={tr.x} y1={tr.y} x2={tr.x} y2={tr.y - 14 * tr.s} stroke={dir.accent} strokeWidth={2.5} />
          <polygon points={`${tr.x},${tr.y - 34 * tr.s} ${tr.x - 11 * tr.s},${tr.y - 14 * tr.s} ${tr.x + 11 * tr.s},${tr.y - 14 * tr.s}`} fill={dir.accent} fillOpacity={0.5} stroke={dir.accent} strokeWidth={1.5} />
          <polygon points={`${tr.x},${tr.y - 43 * tr.s} ${tr.x - 8 * tr.s},${tr.y - 26 * tr.s} ${tr.x + 8 * tr.s},${tr.y - 26 * tr.s}`} fill={dir.accent} fillOpacity={0.45} stroke={dir.accent} strokeWidth={1.2} />
        </g>
      ))}
      <polygon points="478,248 566,270 566,278 478,256" fill={dir.ivory} fillOpacity={0.15} stroke={dir.accent2} strokeWidth={1.5} />
      <line x1={500} y1={255} x2={500} y2={270} stroke={dir.accent2} strokeWidth={2} />
      <line x1={530} y1={262} x2={530} y2={276} stroke={dir.accent2} strokeWidth={2} />
      <line x1={558} y1={269} x2={558} y2={284} stroke={dir.accent2} strokeWidth={2} />

      <path d="M 340 312 L 512 284" fill="none" stroke={dir.accent2} strokeWidth={1.6} strokeDasharray="7 7" strokeDashoffset={-t * 1.2} opacity={0.35} />
      <path d="M 340 312 L 512 284" fill="none" stroke={dir.accent2} strokeWidth={2} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ferryT} opacity={0.75} />
      <g transform={`translate(${ferryX} ${ferryY}) scale(1.05)`}>
        <path d="M -24 0 L 24 0 L 16 11 L -16 11 Z" fill={dir.ivory} fillOpacity={0.15} stroke={dir.accent2} strokeWidth={2.5} strokeLinejoin="round" />
        <rect x={-9} y={-10} width={18} height={10} fill={dir.accent} fillOpacity={0.7} stroke={dir.accent2} strokeWidth={1.5} />
        <line x1={0} y1={-10} x2={0} y2={-22} stroke={dir.accent2} strokeWidth={2} />
        <polygon points="0,-22 12,-18 0,-14" fill={dir.danger} />
      </g>

      <text x="320" y="350" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" letterSpacing="0.16em" fill={dir.accent2}>77 KORBAN</text>
    </Shell>
  );
}


export const SvgAnimation = BreivikUtoya2011Diagram;
