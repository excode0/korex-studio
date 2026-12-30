import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import type { ArtDirection } from "../../../../remotion/premium/art-direction";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

function Shell({ title, dir, w, h, at = 16, children }: { title: string; dir: ArtDirection; w: number; h: number; at?: number; children: React.ReactNode }) {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 30], [0, 1], CLAMP);
  return (
    <div style={{ width: w, height: h }}>
      <svg viewBox="0 0 640 360" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
        <rect x="1" y="1" width="638" height="358" fill="rgba(6,8,12,0.72)" stroke="rgba(244,240,232,0.22)" opacity={p} />
        <text x="18" y="28" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" letterSpacing="0.12em" fill={dir.accent2} opacity={p}>{title}</text>
        <text x="622" y="28" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.1em" fill={dir.muted} opacity={p}>ILUSTRASI</text>
        <line x1="18" y1="38" x2="622" y2="38" stroke="rgba(244,240,232,0.14)" strokeWidth="1" opacity={p} />
        <g opacity={p}>{children}</g>
      </svg>
    </div>
  );
}

export function TokyoSarinOchida1995Diagram({ c, chapter, dur, w, h, at = 16, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = Math.max(0, frame - at);
  const slideSpan = Math.max(34, Math.min(60, dur - at - 80));
  const slide = interpolate(frame, [at + 4, at + 4 + slideSpan], [0, 1], CLAMP);
  const ease = 1 - Math.pow(1 - slide, 3);
  const slideX = -640 * (1 - ease);
  const X0 = 34, CAR_W = 108, GAP = 8, CAR_Y = 148, CAR_H = 84, HL = 2;
  const cars = [0, 1, 2, 3, 4];
  const drops = [0, 1, 2];

  return (
    <Shell title="LIMA GERBONG · SATU PAGI" dir={dir} w={w} h={h} at={at}>
      <rect x="1" y="38" width="638" height="234" fill="rgba(137,147,163,0.04)" />
      <line x1="1" y1="128" x2="639" y2="128" stroke="rgba(244,240,232,0.08)" strokeWidth="1" />

      <text x="36" y="88" fontFamily={FONT.serif} fontSize="40" fill={dir.accent}>5</text>
      <text x="68" y="86" fontFamily={FONT.mono} fontWeight="700" fontSize="13" letterSpacing="0.1em" fill={dir.ivory}>KERETA</text>
      <text x="36" y="108" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" letterSpacing="0.08em" fill={dir.accent2}>TOKYO METRO</text>
      <text x="36" y="126" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={dir.ivory}>20 MARET 1995</text>

      <line x1="242" y1="44" x2="242" y2="58" stroke={dir.muted} strokeWidth="2" />
      <line x1="358" y1="44" x2="358" y2="58" stroke={dir.muted} strokeWidth="2" />
      <rect x="214" y="58" width="172" height="38" rx="4" fill={dir.paper} stroke={dir.accent2} strokeWidth="2.2" />
      <circle cx="232" cy="77" r="7" fill="none" stroke={dir.danger} strokeWidth="2.2" />
      <text x="310" y="74" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" letterSpacing="0.04em" fill="rgba(6,8,12,0.92)">KASUMIGASEKI</text>
      <text x="310" y="88" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.08em" fill="rgba(6,8,12,0.75)">TOKYO METRO</text>

      {Array.from({ length: 28 }, (_, i) => (
        <rect key={i} x={8 + i * 22} y="248" width="7" height="14" fill="rgba(137,147,163,0.25)" />
      ))}
      <line x1="4" y1="249" x2="636" y2="249" stroke={dir.muted} strokeWidth="3" />
      <line x1="4" y1="257" x2="636" y2="257" stroke={dir.muted} strokeWidth="2" opacity="0.7" />

      <g transform={`translate(${slideX} 0)`}>
        {cars.map((i) => {
          const cx = X0 + i * (CAR_W + GAP);
          const hl = i === HL;
          const open = interpolate(frame, [at + 40 + i * 6, at + 68 + i * 6], [0, 1], CLAMP);
          const lit = Math.min(1, Math.max(0, spring({ frame: Math.max(0, frame - at - 78 - i * 9), fps, config: { damping: 11, stiffness: 190 } })));
          const mx = cx + CAR_W / 2;
          const glow = hl ? 0.55 + 0.45 * (0.5 + 0.5 * Math.sin(t * 0.28)) : 1;
          return (
            <g key={i}>
              <clipPath id={`ts-car-clip-${i}`}>
                <rect x={cx} y={CAR_Y} width={CAR_W} height={CAR_H} rx="7" />
              </clipPath>
              <g clipPath={`url(#ts-car-clip-${i})`}>
                <rect x={cx} y={CAR_Y} width={CAR_W} height={CAR_H} rx="7" fill={hl ? "rgba(216,59,75,0.10)" : "rgba(6,8,12,0.92)"} />
                <rect x={cx} y={CAR_Y} width={CAR_W} height="8" fill="rgba(244,240,232,0.12)" />
                <rect x={cx + 10} y={CAR_Y + 18} width="22" height="24" rx="3" fill="rgba(232,225,210,0.16)" stroke="rgba(232,225,210,0.4)" strokeWidth="1.2" />
                <rect x={cx + 76} y={CAR_Y + 18} width="22" height="24" rx="3" fill="rgba(232,225,210,0.16)" stroke="rgba(232,225,210,0.4)" strokeWidth="1.2" />
                <rect x={cx + 42} y={CAR_Y + 12} width="24" height="9" rx="2" fill="rgba(232,225,210,0.12)" stroke="rgba(232,225,210,0.3)" strokeWidth="1" />
                <rect x={cx + 42} y={CAR_Y + 26} width="24" height="52" fill={hl ? "rgba(216,59,75,0.16)" : "rgba(244,240,232,0.05)"} stroke="rgba(232,225,210,0.3)" strokeWidth="1.2" />
                <rect x={cx + 42 - open * 10} y={CAR_Y + 26} width="12" height="52" fill={dir.panel} stroke={dir.accent2} strokeWidth="1.4" />
                <rect x={cx + 54 + open * 10} y={CAR_Y + 26} width="12" height="52" fill={dir.panel} stroke={dir.accent2} strokeWidth="1.4" />
                <rect x={cx + 45 - open * 10} y={CAR_Y + 31} width="6" height="14" rx="1" fill="rgba(232,225,210,0.18)" />
                <rect x={cx + 57 + open * 10} y={CAR_Y + 31} width="6" height="14" rx="1" fill="rgba(232,225,210,0.18)" />
                <rect x={cx} y={CAR_Y} width={CAR_W} height={CAR_H} rx="7" fill="none" stroke={hl ? dir.danger : dir.accent} strokeWidth={hl ? 3 : 2.4} />
                <text x={cx + 10} y={CAR_Y + CAR_H - 7} fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill="rgba(244,240,232,0.55)">{`0${i + 1}`}</text>
              </g>
              <line x1={cx + 24} y1="238" x2={cx + 84} y2="238" stroke={dir.muted} strokeWidth="2.4" />
              <circle cx={cx + 24} cy="240" r="8.5" fill="rgba(6,8,12,0.96)" stroke={dir.accent2} strokeWidth="2.2" />
              <circle cx={cx + 84} cy="240" r="8.5" fill="rgba(6,8,12,0.96)" stroke={dir.accent2} strokeWidth="2.2" />
              <circle cx={cx + 24} cy="240" r="3" fill={dir.accent2} />
              <circle cx={cx + 84} cy="240" r="3" fill={dir.accent2} />
              <line x1={mx} y1="142" x2={mx} y2="148" stroke={dir.muted} strokeWidth="1.6" />
              <circle cx={mx} cy="138" r={11 * lit} fill="none" stroke={hl ? dir.danger : dir.accent2} strokeWidth="1.4" opacity={0.45 * lit * glow} />
              <circle cx={mx} cy="138" r="5.5" fill={lit > 0.2 ? (hl ? dir.danger : dir.accent2) : "rgba(6,8,12,0.95)"} stroke={hl ? dir.danger : dir.accent2} strokeWidth="1.8" opacity={0.35 + 0.65 * lit} />
            </g>
          );
        })}
      </g>

      <rect x="432" y="54" width="172" height="100" rx="8" fill="rgba(6,8,12,0.94)" stroke={dir.accent2} strokeWidth="1.8" />
      <path d="M488 98 Q488 84 504 84 H532 Q548 84 548 98 V110 Q548 120 536 120 H500 Q488 120 488 110 Z" fill="rgba(244,240,232,0.08)" stroke={dir.ivory} strokeWidth="2" />
      <path d="M492 109 Q504 103 518 109 T545 109 V113 Q545 119 535 119 H501 Q492 119 492 113 Z" fill={dir.accent2} opacity="0.25" />
      <g transform="rotate(-24 510 88)">
        <path d="M484 78 Q510 56 536 78 Z" fill="rgba(72,185,167,0.25)" stroke={dir.accent} strokeWidth="2.2" strokeLinejoin="round" />
        <line x1="510" y1="78" x2="510" y2="104" stroke={dir.accent} strokeWidth="2.6" />
        <line x1="510" y1="60" x2="494" y2="78" stroke={dir.accent2} strokeWidth="1.2" />
        <line x1="510" y1="60" x2="526" y2="78" stroke={dir.accent2} strokeWidth="1.2" />
        <polygon points="510,104 506,112 514,112" fill={dir.danger} />
      </g>
      {drops.map((i) => {
        const ph = (t * 0.055 + i / 3) % 1;
        return <circle key={i} cx={506 + i * 12} cy={122 + ph * 14} r="2.4" fill={dir.accent2} opacity={(1 - ph) * 0.9} />;
      })}
      <text x="518" y="148" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" letterSpacing="0.14em" fill={dir.danger}>SARIN</text>
      <path d="M432 134 L320 134 L320 142" fill="none" stroke={dir.danger} strokeWidth="1.6" strokeDasharray="4 4" opacity="0.8" />

      <rect x="1" y="270" width="638" height="89" fill="rgba(6,8,12,0.55)" />
      <line x1="1" y1="270" x2="639" y2="270" stroke={dir.accent2} strokeWidth="2" opacity="0.5" />
      <line x1="1" y1="278" x2="639" y2="278" stroke={dir.accent2} strokeWidth="3" strokeDasharray="12 12" opacity="0.22" />
      <text x="18" y="336" fontFamily={FONT.mono} fontSize="10.5" fill={dir.muted}>{chapter.dateLabel.toUpperCase()}</text>
      <text x="622" y="336" textAnchor="end" fontFamily={FONT.mono} fontSize="10.5" fill={dir.muted}>{(c.places[0]?.label ?? "Tokyo Metro").toUpperCase()}</text>
    </Shell>
  );
}


export const SvgAnimation = TokyoSarinOchida1995Diagram;
