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

const TIERS = [
  "M 92 226 C 130 262 190 280 250 280 C 310 280 370 262 408 226",
  "M 104 244 C 140 276 194 292 250 292 C 306 292 360 276 396 244",
  "M 122 262 C 154 288 200 301 250 301 C 300 301 346 288 378 262",
  "M 146 278 C 174 296 210 307 250 307 C 290 307 326 296 354 278",
];

export function HambalangDiagram({ c, chapter, dur, w, h, at = 16, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = (f: number) => Math.min(1, Math.max(0, spring({ frame: Math.max(0, frame - f), fps, config: { damping: 14, stiffness: 170 } })));
  const ramp = (a: number, b: number) => interpolate(frame, [a, b], [0, 1], clamp);
  const t = Math.max(0, frame - at);
  const pDraw = interpolate(frame, [at + 14, at + 96], [0, 0.72], clamp);
  const pRoof = Math.min(1, pDraw * 1.1);
  const money = interpolate(frame, [at + 8, at + 52], [0, 2.5], clamp);
  const craneA = Math.sin(t * 0.05) * 7 - 6;
  const stamp = pop(at + 74);
  const wv = Math.sin(t * 0.09) * 5;
  const pFlow = ramp(at + 26, at + 48);

  const coins = [0, 1, 2, 3, 4, 5, 6].map((i) => {
    const ct = ((t * 0.016 + i / 7) % 1 + 1) % 1;
    const x = (1 - ct) * (1 - ct) * 392 + 2 * (1 - ct) * ct * 492 + ct * ct * 548;
    const y = (1 - ct) * (1 - ct) * 242 + 2 * (1 - ct) * ct * 252 + ct * ct * 148;
    return { x, y, op: Math.sin(Math.PI * ct) };
  });

  return (
    <Shell title="HAMBALANG — SPORT CENTRE" dir={dir} w={w} h={h} at={at}>
      <text x="24" y="56" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" letterSpacing="0.08em" fill={dir.accent2}>2010 – 2023</text>
      <text x="24" y="94" fontFamily={FONT.serif} fontSize="32" fill={dir.danger}>{`Rp ${money.toFixed(1).replace(".", ",")}`}</text>
      <text x="26" y="112" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" letterSpacing="0.16em" fill={dir.accent2}>TRILIUN</text>

      <ellipse cx="250" cy="206" rx="172" ry="46" fill="rgba(6,8,12,0.82)" stroke={dir.accent} strokeWidth="2.2" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pDraw} />
      <path d="M 78 206 C 82 284 160 320 250 320 C 340 320 418 284 422 206" fill="rgba(6,8,12,0.62)" stroke={dir.accent} strokeWidth="2.4" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pDraw} />
      <ellipse cx="250" cy="204" rx="112" ry="26" fill="rgba(6,8,12,0.86)" stroke={dir.accent2} strokeWidth="1.8" />
      {TIERS.map((d, i) => (
        <path key={i} d={d} fill="none" stroke={i < 2 ? dir.accent2 : dir.accent} strokeWidth="1.9" opacity="0.85" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pDraw} />
      ))}
      {[
        "M 112 216 C 118 250 150 274 190 288",
        "M 150 210 C 152 246 176 272 210 290",
        "M 190 205 C 190 242 206 268 232 286",
      ].map((d, i) => (
        <path key={i} d={d} fill="none" stroke="rgba(244,240,232,0.22)" strokeWidth="1.2" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pDraw} />
      ))}

      <path d="M 92 158 L 106 146 L 122 158 L 138 146 L 154 158 L 170 146 L 186 158 L 202 146 L 218 158 L 234 146 L 250 158" fill="none" stroke={dir.accent} strokeWidth="2.2" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pRoof} />
      <line x1="96" y1="188" x2="96" y2="158" stroke={dir.accent} strokeWidth="2.4" opacity={pRoof} />
      <line x1="140" y1="177" x2="140" y2="158" stroke={dir.accent} strokeWidth="2.4" opacity={pRoof} />
      <line x1="184" y1="168" x2="184" y2="158" stroke={dir.accent} strokeWidth="2.4" opacity={pRoof} />
      <line x1="366" y1="190" x2="366" y2="170" stroke={dir.accent2} strokeWidth="2.2" opacity="0.5" />
      <line x1="404" y1="200" x2="404" y2="182" stroke={dir.accent2} strokeWidth="2.2" opacity="0.5" />

      <line x1="438" y1="68" x2="438" y2="300" stroke={dir.accent} strokeWidth="4" strokeLinecap="round" />
      <line x1="420" y1="300" x2="458" y2="300" stroke={dir.accent} strokeWidth="4" strokeLinecap="round" />
      <path d="M432 92 L444 110 L432 128 L444 146 L432 164 L444 182 L432 200 L444 218 L432 236 L444 254 L432 272 L444 290" fill="none" stroke={dir.accent2} strokeWidth="1.2" opacity="0.7" />
      <g transform={`rotate(${craneA} 438 70)`}>
        <line x1="438" y1="70" x2="332" y2="54" stroke={dir.accent} strokeWidth="4" strokeLinecap="round" />
        <line x1="438" y1="70" x2="476" y2="64" stroke={dir.accent} strokeWidth="3" strokeLinecap="round" />
        <rect x="466" y="64" width="12" height="12" fill={dir.accent2} opacity="0.8" />
        <line x1="336" y1="55" x2="336" y2="118" stroke={dir.accent2} strokeWidth="1.4" strokeDasharray="3 3" />
        <path d="M336 118 q0 9 9 9" fill="none" stroke={dir.accent} strokeWidth="2" strokeLinecap="round" />
        <circle cx="336" cy="55" r="3" fill={dir.accent} />
      </g>

      <path d="M 556 100 Q 574 90 592 100 Q 608 110 620 100 L 620 132 Q 604 142 588 132 Q 572 122 556 132 Z" fill={dir.danger} opacity="0.85" transform={`translate(0 ${wv * 0.4})`} />
      <circle cx="590" cy="116" r="6" fill={dir.ivory} opacity="0.8" />
      <line x1="556" y1="94" x2="556" y2="178" stroke={dir.ivory} strokeWidth="3" strokeLinecap="round" />
      <text x="588" y="194" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.12em" fill={dir.accent2}>PARTAI</text>

      <path d="M392 242 Q 492 252 548 148" fill="none" stroke={dir.accent2} strokeWidth="1.6" strokeDasharray="3 7" opacity={0.35 * pFlow} />
      {coins.map((co, i) => (
        <g key={i} opacity={co.op * pFlow}>
          <circle cx={co.x} cy={co.y} r="7.5" fill={dir.accent} stroke="rgba(6,8,12,0.8)" strokeWidth="1.6" />
          <circle cx={co.x} cy={co.y} r="4.2" fill="none" stroke="rgba(6,8,12,0.65)" strokeWidth="1.3" />
        </g>
      ))}
      <text x="486" y="298" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.08em" fill={dir.accent2} opacity={pFlow}>ALIRAN DANA</text>

      <g transform="translate(24 244) rotate(-4)">
        <rect x="0" y="0" width="68" height="88" rx="2" fill={dir.paper} stroke="rgba(6,8,12,0.4)" strokeWidth="1.2" />
        <path d="M 52 0 L 68 16 L 52 16 Z" fill="rgba(6,8,12,0.2)" />
        <rect x="9" y="24" width="44" height="3" fill="rgba(6,8,12,0.4)" />
        <rect x="9" y="33" width="50" height="3" fill="rgba(6,8,12,0.4)" />
        <rect x="9" y="42" width="38" height="3" fill="rgba(6,8,12,0.4)" />
        <rect x="9" y="51" width="46" height="3" fill="rgba(6,8,12,0.4)" />
        <rect x="9" y="60" width="30" height="3" fill="rgba(6,8,12,0.4)" />
        <circle cx="48" cy="71" r="9" fill="none" stroke={dir.danger} strokeWidth="2" />
      </g>
      <text x="24" y="347" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.1em" fill={dir.accent2}>KONTRAK</text>

      <g opacity={stamp} transform={`translate(252 271) rotate(-5) scale(${0.7 + stamp * 0.3}) translate(-252 -271)`}>
        <rect x="160" y="254" width="184" height="34" rx="3" fill="rgba(6,8,12,0.78)" stroke={dir.danger} strokeWidth="2.5" />
        <text x="252" y="278" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="18" letterSpacing="0.1em" fill={dir.danger}>TAK SELESAI</text>
      </g>
    </Shell>
  );
}


export const SvgAnimation = HambalangDiagram;
