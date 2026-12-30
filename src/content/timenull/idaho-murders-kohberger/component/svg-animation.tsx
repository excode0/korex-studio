import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import type { ArtDirection } from "../../../../remotion/premium/art-direction";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

function Shell({ title, dir, w, h, at = 16, children }: { title: string; dir: ArtDirection; w: number; h: number; at?: number; children: React.ReactNode }) {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 30], [0, 1], clamp);
  return (
    <div style={{ width: w, height: h }}>
      <svg viewBox="0 0 640 360" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
        <rect x="1" y="1" width="638" height="358" fill="rgba(6,8,12,0.72)" stroke="rgba(244,240,232,0.22)" opacity={p} />
        <text x="18" y="28" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" letterSpacing="0.12em" fill={dir.accent2} opacity={p}>{title}</text>
        <text x="622" y="28" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.14em" fill={dir.muted} opacity={p}>ILUSTRASI</text>
        <g opacity={p}>{children}</g>
      </svg>
    </div>
  );
}

const WINDOWS: Array<{ x: number; y: number; lit: number }> = [
  { x: 94, y: 170, lit: 0 }, { x: 140, y: 170, lit: -1 }, { x: 186, y: 170, lit: 1 }, { x: 232, y: 170, lit: -1 },
  { x: 94, y: 214, lit: -1 }, { x: 140, y: 214, lit: 2 }, { x: 186, y: 214, lit: -1 }, { x: 232, y: 214, lit: 3 },
  { x: 94, y: 258, lit: -1 }, { x: 140, y: 258, lit: 4 }, { x: 186, y: 258, lit: -1 },
];

export function IdahoMurdersKohbergerDiagram({ c, chapter, dur, w, h, at = 16, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = (f: number) => Math.min(1, Math.max(0, spring({ frame: Math.max(0, frame - f), fps, config: { damping: 14, stiffness: 170 } })));
  const ramp = (a: number, b: number) => interpolate(frame, [a, b], [0, 1], clamp);
  const t = Math.max(0, frame - at);
  const pHouse = ramp(at + 2, at + 38);
  const carX = interpolate(frame, [at + 10, Math.max(at + 50, dur - 20)], [318, 424], clamp);
  const sheath = pop(at + 58);
  const dateTag = pop(at + 6);
  const sPulse = (t % 46) / 46;

  return (
    <Shell title="1122 KING ROAD — MOSCOW, IDAHO" dir={dir} w={w} h={h} at={at}>
      {[[320, 62], [364, 84], [410, 54], [452, 108], [604, 56], [622, 110], [300, 108]].map(([sx, sy], i) => (
        <circle key={i} cx={sx} cy={sy} r={i % 2 ? 1.4 : 1.9} fill="rgba(244,240,232,0.38)" />
      ))}

      <text x="28" y="50" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.16em" fill={dir.accent2}>DINI HARI</text>
      <text x="26" y="88" fontFamily={FONT.display} fontWeight="800" fontSize="38" letterSpacing="0.02em" fill={dir.ivory}>04.00</text>
      <g opacity={dateTag}>
        <rect x="28" y="96" width="150" height="22" rx="3" fill="rgba(6,8,12,0.82)" stroke={dir.accent2} strokeWidth="1.4" />
        <text x="38" y="111.5" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" letterSpacing="0.05em" fill={dir.accent2}>13 NOVEMBER 2022</text>
      </g>

      <rect x="80" y="160" width="208" height="146" fill="rgba(6,8,12,0.84)" stroke={dir.accent2} strokeWidth="2.2" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pHouse} />
      <path d="M 68 160 L 120 122 L 250 122 L 302 160 Z" fill="rgba(6,8,12,0.88)" stroke={dir.accent} strokeWidth="2.4" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pHouse} />
      <rect x="208" y="102" width="16" height="22" fill="rgba(6,8,12,0.9)" stroke={dir.accent2} strokeWidth="1.6" />
      <line x1="82" y1="200" x2="286" y2="200" stroke="rgba(244,240,232,0.15)" strokeWidth="1.2" />
      <line x1="82" y1="248" x2="286" y2="248" stroke="rgba(244,240,232,0.15)" strokeWidth="1.2" />

      {WINDOWS.map((win, i) => {
        const p = win.lit >= 0 ? pop(at + 12 + win.lit * 11) : 0;
        return (
          <g key={i}>
            {win.lit >= 0 ? <rect x={win.x - 5} y={win.y - 5} width="36" height="32" fill={dir.accent} opacity={0.16 * p} /> : null}
            <rect x={win.x} y={win.y} width="26" height="22" fill={win.lit >= 0 ? dir.accent : "rgba(6,8,12,0.85)"} opacity={win.lit >= 0 ? 0.25 + 0.72 * p : 1} stroke={win.lit >= 0 ? dir.accent : dir.accent2} strokeWidth="1.5" />
            <line x1={win.x + 13} y1={win.y} x2={win.x + 13} y2={win.y + 22} stroke="rgba(6,8,12,0.5)" strokeWidth="1.4" />
            <line x1={win.x} y1={win.y + 11} x2={win.x + 26} y2={win.y + 11} stroke="rgba(6,8,12,0.5)" strokeWidth="1.4" />
          </g>
        );
      })}

      <rect x="228" y="244" width="36" height="16" rx="2" fill="rgba(6,8,12,0.9)" stroke={dir.accent2} strokeWidth="1.2" />
      <text x="246" y="256" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" fill={dir.accent}>1122</text>
      <rect x="232" y="268" width="28" height="38" fill="rgba(6,8,12,0.94)" stroke={dir.accent2} strokeWidth="1.8" />
      <circle cx="236" cy="288" r="1.8" fill={dir.accent} />
      <circle cx="275" cy="270" r="8" fill={dir.accent} opacity="0.18" />
      <circle cx="275" cy="270" r="3" fill={dir.accent} opacity="0.9" />

      <line x1="20" y1="306" x2="620" y2="306" stroke="rgba(244,240,232,0.2)" strokeWidth="1.5" />
      <rect x="20" y="308" width="600" height="50" fill="rgba(6,8,12,0.55)" />
      <line x1="20" y1="338" x2="620" y2="338" stroke="rgba(244,240,232,0.18)" strokeWidth="2" strokeDasharray="16 12" />

      <g opacity={pHouse}>
        <line x1="470" y1="88" x2="448" y2="306" stroke={dir.accent2} strokeWidth="2.4" />
        <line x1="470" y1="88" x2="492" y2="306" stroke={dir.accent2} strokeWidth="2.4" />
        {[130, 180, 230, 280].map((y) => {
          const hw = ((y - 92) / 214) * 22;
          return <line key={y} x1={470 - hw} y1={y} x2={470 + hw} y2={y} stroke={dir.accent2} strokeWidth="1.4" />;
        })}
        <line x1="470" y1="88" x2="470" y2="64" stroke={dir.accent} strokeWidth="2.4" />
        <line x1="462" y1="74" x2="478" y2="74" stroke={dir.accent} strokeWidth="1.8" />
        <line x1="464" y1="82" x2="476" y2="82" stroke={dir.accent} strokeWidth="1.8" />
        <circle cx="470" cy="64" r="3.2" fill={dir.danger} />
        <rect x="456" y="280" width="28" height="24" rx="2" fill="rgba(6,8,12,0.9)" stroke={dir.accent2} strokeWidth="1.6" />
      </g>
      {t > 0 ? [0, 1, 2].map((k) => {
        const pr = (t * 1.1 + k * 22) % 66;
        const rr = 16 + pr;
        const op = Math.max(0, 1 - pr / 64) * 0.85;
        const ax = 470 + rr * 0.62;
        const ay = 84;
        return <path key={k} d={`M ${ax} ${ay - rr * 0.78} A ${rr} ${rr} 0 0 1 ${ax} ${ay + rr * 0.78}`} fill="none" stroke={dir.accent2} strokeWidth="2" strokeLinecap="round" opacity={op} />;
      }) : null}

      <g transform={`translate(${carX} 300)`}>
        <path d="M 0 20 L 8 12 L 34 9 L 52 2 L 78 3 L 102 12 L 110 17 L 110 24 L 0 24 Z" fill={dir.ivory} opacity="0.92" stroke="rgba(6,8,12,0.7)" strokeWidth="1.2" />
        <path d="M 50 7 L 74 7 L 92 15 L 46 15 Z" fill="rgba(6,8,12,0.75)" />
        <circle cx="24" cy="25" r="7" fill="rgba(6,8,12,0.95)" stroke={dir.accent2} strokeWidth="2" />
        <circle cx="24" cy="25" r="2.6" fill={dir.accent2} />
        <circle cx="86" cy="25" r="7" fill="rgba(6,8,12,0.95)" stroke={dir.accent2} strokeWidth="2" />
        <circle cx="86" cy="25" r="2.6" fill={dir.accent2} />
        <rect x="102" y="15" width="6" height="4" rx="1" fill={dir.accent} />
      </g>

      <g opacity={sheath}>
        <circle cx="566" cy="232" r="42" fill={dir.accent} opacity="0.08" />
        <circle cx="566" cy="232" r={34 + sPulse * 20} fill="none" stroke={dir.danger} strokeWidth="1.5" opacity={(1 - sPulse) * 0.55} />
        <g transform="translate(566 232) rotate(26)">
          <path d="M -10 -34 L 10 -34 L 10 26 Q 10 40 0 46 Q -10 40 -10 26 Z" fill="rgba(6,8,12,0.85)" stroke={dir.danger} strokeWidth="2.4" />
          <rect x="-12" y="-39" width="24" height="9" rx="1.5" fill={dir.danger} opacity="0.55" />
          <circle cx="-3" cy="-8" r="2.2" fill={dir.accent} />
          <circle cx="3" cy="4" r="2.2" fill={dir.accent} />
          <circle cx="-2" cy="16" r="2.2" fill={dir.accent} />
          <circle cx="2" cy="28" r="2.2" fill={dir.accent} />
        </g>
      </g>
      <text x="566" y="300" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" letterSpacing="0.06em" fill={dir.danger} opacity={sheath}>SARUNG PISAU</text>

      <text x="24" y="348" fontFamily={FONT.mono} fontWeight="700" fontSize="12.5" letterSpacing="0.08em" fill={dir.accent2}>1122 KING ROAD</text>
      <text x="330" y="350" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.05em" fill={dir.ivory} opacity="0.85">HYUNDAI PUTIH</text>
      <text x="536" y="350" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.05em" fill={dir.accent2}>MENARA PONSEL</text>
    </Shell>
  );
}


export const SvgAnimation = IdahoMurdersKohbergerDiagram;
