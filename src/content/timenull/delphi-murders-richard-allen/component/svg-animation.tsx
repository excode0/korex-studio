import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import type { ArtDirection } from "../../../../remotion/premium/art-direction";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

function Shell({ title, note, dir, w, h, at = 16, children }: { title: string; note: string; dir: ArtDirection; w: number; h: number; at?: number; children: React.ReactNode }) {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 26], [0, 1], clamp);
  return (
    <div style={{ width: w, height: h }}>
      <svg viewBox="0 0 640 360" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
        <rect x="1" y="1" width="638" height="358" fill="rgba(6,8,12,0.72)" stroke="rgba(244,240,232,0.22)" opacity={p} />
        <rect x="1" y="1" width="638" height="4" fill={dir.danger} opacity={p * 0.85} />
        <text x="18" y="28" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" letterSpacing="0.12em" fill={dir.accent2} opacity={p}>{title}</text>
        <text x="622" y="28" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.1em" fill={dir.muted} opacity={p}>{note}</text>
        <g opacity={p}>{children}</g>
      </svg>
    </div>
  );
}

const stars: Array<[number, number]> = [[324, 60], [354, 88], [424, 64], [468, 94], [524, 60], [564, 86], [608, 106], [486, 136]];
const pines: Array<[number, number]> = [[46, 266], [164, 272], [224, 262], [300, 276], [452, 266], [528, 274], [606, 264]];

export function DelphiMurdersRichardAllenDiagram({ c, chapter, dur, w, h, at = 16, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const a = dir.accent, a2 = dir.accent2, dg = dir.danger, iv = dir.ivory, mt = dir.muted, pn = dir.panel;
  const trussP = interpolate(frame, [at + 8, at + 74], [0, 1], clamp);
  const tlP = interpolate(frame, [at + 16, Math.max(at + 100, dur - 24)], [0, 1], clamp);
  const bulletP = interpolate(frame, [at + 62, at + 88], [0, 1], clamp);
  const yearsP = interpolate(frame, [at + 78, at + 128], [0, 1], clamp);
  const years = Math.round(yearsP * 7);
  const recOn = Math.sin(frame * 0.5) > -0.15;
  const walkX = 356 + Math.sin(frame * 0.035) * 5;
  const walkY = Math.sin(frame * 0.16) * 1.2;
  let zip = "M 58 190";
  for (let i = 0; i < 21; i++) {
    const x = 84 + i * 25;
    zip += ` L ${x} ${i % 2 === 0 ? 158 : 190}`;
  }
  zip += " L 594 190";
  let bents = "";
  [105, 205, 305, 405, 505].forEach((x) => {
    bents += ` M ${x - 7} 160 L ${x - 7} 250 M ${x + 7} 160 L ${x + 7} 250 M ${x - 7} 192 L ${x + 7} 226 M ${x + 7} 192 L ${x - 7} 226`;
  });
  return (
    <Shell title="JALUR MONON · DELPHI, INDIANA" note="ILUSTRASI" dir={dir} w={w} h={h} at={at}>
      {stars.map(([sx, sy], i) => (
        <circle key={i} cx={sx} cy={sy} r={i % 2 === 0 ? 1.6 : 1.2} fill={iv} opacity={0.25 + 0.3 * Math.abs(Math.sin(frame * 0.045 + i * 1.4))} />
      ))}
      <text x="18" y="50" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" letterSpacing="0.07em" fill={a2}>{c.yearLabel.toUpperCase()} · DELPHI, INDIANA</text>
      <text x="18" y="73" fontFamily={FONT.display} fontWeight="800" fontSize="16" letterSpacing="0.04em" fill={a}>MONON HIGH BRIDGE</text>
      <text x="18" y="89" fontFamily={FONT.mono} fontSize="10" letterSpacing="0.05em" fill={mt}>JEMBATAN REL TINGGI · SKEMA RANGKA</text>

      <path d="M 10 214 Q 96 172 190 204 Q 280 174 376 206 Q 478 174 630 202 L 630 352 L 10 352 Z" fill={pn} opacity="0.78" />
      <path d="M 10 254 Q 118 218 238 248 Q 378 214 498 246 Q 568 228 630 242 L 630 352 L 10 352 Z" fill="rgba(6,8,12,0.9)" />

      {pines.map(([tx, ty], i) => (
        <g key={i}>
          <polygon points={`${tx - 6},${ty} ${tx},${ty - 17} ${tx + 6},${ty}`} fill="rgba(6,8,12,0.96)" stroke={mt} strokeWidth="0.8" opacity="0.7" />
          <line x1={tx} y1={ty} x2={tx} y2={ty + 5} stroke={mt} strokeWidth="1.4" opacity="0.5" />
        </g>
      ))}

      <line x1="48" y1="158" x2="598" y2="158" stroke={iv} strokeWidth="3.4" strokeDasharray="620" strokeDashoffset={620 * (1 - trussP)} />
      <line x1="52" y1="141" x2="594" y2="141" stroke={a2} strokeWidth="1.8" strokeDasharray="620" strokeDashoffset={620 * (1 - trussP)} opacity="0.85" />
      {Array.from({ length: 25 }, (_, i) => (
        <line key={i} x1={58 + i * 22} y1="142" x2={58 + i * 22} y2="158" stroke={a2} strokeWidth="1.3" opacity={Math.max(0, Math.min(1, trussP * 1.7 - i * 0.03)) * 0.7} />
      ))}
      <path d={zip} fill="none" stroke={a2} strokeWidth="2.2" strokeLinejoin="round" strokeDasharray="760" strokeDashoffset={760 * (1 - trussP)} />
      <path d={bents} fill="none" stroke={a} strokeWidth="2" opacity="0.85" strokeDasharray="1500" strokeDashoffset={1500 * (1 - trussP)} />

      <g transform={`translate(${walkX} ${walkY})`}>
        <circle cx="0" cy="131" r="4.4" fill="rgba(6,8,12,0.96)" stroke={a2} strokeWidth="0.9" />
        <path d="M -9 131 L 8 129" stroke="rgba(6,8,12,0.96)" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M -6 137 Q 0 134 6 137 L 7 150 L -7 150 Z" fill="rgba(6,8,12,0.96)" stroke={a2} strokeWidth="0.8" />
        <path d="M -3 150 L -4 158 M 3 150 L 4 158" stroke="rgba(6,8,12,0.96)" strokeWidth="2.6" strokeLinecap="round" />
      </g>
      <text x="356" y="112" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12.5" letterSpacing="0.06em" fill={dg}>"BRIDGE GUY"</text>
      <path d="M 356 116 L 356 124" stroke={dg} strokeWidth="1.5" />

      <rect x="238" y="250" width="166" height="56" rx="6" fill="rgba(6,8,12,0.84)" stroke={a} strokeOpacity="0.5" strokeWidth="1.2" />
      <text x="321" y="284" textAnchor="middle" fontFamily={FONT.serif} fontSize="30" fill={a} opacity={Math.min(1, yearsP * 2)}>{years} TAHUN</text>
      <text x="321" y="299" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.1em" fill={mt}>MENUNGGU KEADILAN</text>

      <g transform={`translate(120 ${296 - (1 - bulletP) * 82}) rotate(-24) scale(1.3)`} opacity={Math.min(1, bulletP * 2.2)}>
        <rect x="-13" y="-7" width="8" height="14" rx="2" fill={a2} stroke={pn} strokeWidth="1" />
        <rect x="-6" y="-5" width="26" height="10" rx="2" fill={a} stroke={pn} strokeWidth="1" />
        <path d="M 20 -5 Q 34 -4 37 0 Q 34 4 20 5 Z" fill={dg} stroke={pn} strokeWidth="1" />
        <line x1="-3" y1="-2.4" x2="18" y2="-2.4" stroke={iv} strokeWidth="0.9" opacity="0.55" />
      </g>
      <text x="164" y="280" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" letterSpacing="0.05em" fill={dg} opacity={Math.min(1, bulletP * 2)}>PELURU .40</text>
      <text x="164" y="296" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.06em" fill={a2} opacity={Math.min(1, bulletP * 2)}>COCOK 2022</text>

      <rect x="492" y="191" width="80" height="17" rx="3" fill="rgba(6,8,12,0.84)" />
      <text x="532" y="204" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.06em" fill={a2}>VIDEO PONSEL</text>
      <g>
        <rect x="502" y="210" width="56" height="106" rx="8" fill="rgba(6,8,12,0.94)" stroke={a2} strokeWidth="2" />
        <rect x="509" y="220" width="42" height="74" rx="3" fill="rgba(244,240,232,0.08)" />
        <circle cx="514" cy="232" r="3" fill={dg} opacity={recOn ? 1 : 0.15} />
        <text x="521" y="236" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={dg}>REC</text>
        <path d="M 528 249 L 541 256 L 528 263 Z" fill={iv} opacity="0.8" />
        {Array.from({ length: 9 }, (_, i) => {
          const h = 5 + Math.abs(Math.sin(frame * 0.24 + i * 0.8)) * 20;
          return <rect key={i} x={511 + i * 4.4} y={292 - h} width="3" height={h} rx="1" fill={i % 3 === 0 ? dg : a} />;
        })}
        <line x1="522" y1="306" x2="538" y2="306" stroke={a2} strokeWidth="2" strokeLinecap="round" />
      </g>

      <line x1="50" y1="342" x2="590" y2="342" stroke="rgba(244,240,232,0.25)" strokeWidth="2.5" />
      <line x1="86" y1="342" x2={86 + 466 * tlP} y2="342" stroke={dg} strokeWidth="2.5" />
      <circle cx="86" cy="342" r="4.5" fill={pn} stroke={a2} strokeWidth="2" />
      <circle cx="320" cy="342" r="4.5" fill={pn} stroke={a2} strokeWidth="2" />
      <circle cx="552" cy="342" r="4.5" fill={pn} stroke={a2} strokeWidth="2" />
      <circle cx={86 + 466 * tlP} cy="342" r="5.5" fill={dg} stroke={pn} strokeWidth="1.5" />
      <text x="86" y="331" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" fill={a2}>13 FEB 2017</text>
      <text x="320" y="331" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" fill={a2}>OKT 2022</text>
      <text x="552" y="331" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" fill={a2}>NOV 2024</text>
    </Shell>
  );
}


export const SvgAnimation = DelphiMurdersRichardAllenDiagram;
