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

export function RafaelAlunGratifikasiDiagram({ c, chapter, dur, w, h, at = 16, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = Math.max(0, frame - at);
  const span = Math.max(70, Math.min(150, dur - at - 60));
  const door = interpolate(frame, [at + 8, at + 8 + span], [0, 1], CLAMP);
  const doorY = -door * 172;
  const stamp = Math.min(1, Math.max(0, spring({ frame: Math.max(0, frame - at - 96), fps, config: { damping: 12, stiffness: 165 } })));
  const scan = (t * 1.2) % 46;

  return (
    <Shell title="GARASI ITU · BRANKAS & LHKPN" dir={dir} w={w} h={h} at={at}>
      <rect x="86" y="104" width="388" height="190" fill="rgba(6,8,12,0.35)" stroke="rgba(244,240,232,0.25)" strokeWidth="2" />
      <polygon points="78,104 280,52 482,104" fill="rgba(6,8,12,0.55)" stroke={dir.accent2} strokeWidth="2" strokeLinejoin="round" />
      <text x="280" y="94" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" letterSpacing="0.12em" fill={dir.accent2}>GARASI ITU · 2023</text>

      <clipPath id="ra-door-clip">
        <rect x="100" y="112" width="360" height="170" />
      </clipPath>
      <g clipPath="url(#ra-door-clip)">
        <rect x="100" y="112" width="360" height="170" fill="rgba(6,8,12,0.96)" />
        <rect x="100" y="112" width="360" height="170" fill="rgba(217,180,74,0.04)" />
        <rect x="100" y="266" width="360" height="16" fill="rgba(244,240,232,0.06)" />

        <g>
          <ellipse cx="208" cy="276" rx="86" ry="5" fill="rgba(0,0,0,0.4)" />
          <path d="M142 224 L154 190 H244 L262 224 Z" fill="rgba(244,240,232,0.10)" stroke={dir.accent} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M160 218 L168 197 H198 V218 Z" fill="rgba(137,147,163,0.3)" stroke={dir.accent2} strokeWidth="1.4" />
          <path d="M206 218 V197 H236 L250 218 Z" fill="rgba(137,147,163,0.3)" stroke={dir.accent2} strokeWidth="1.4" />
          <path d="M118 224 H288 L298 240 V258 H114 V238 Z" fill="rgba(72,185,167,0.22)" stroke={dir.accent} strokeWidth="2.4" strokeLinejoin="round" />
          <circle cx="122" cy="238" r="14" fill="rgba(6,8,12,0.9)" stroke={dir.ivory} strokeWidth="3" />
          <circle cx="122" cy="238" r="5" fill="none" stroke={dir.accent2} strokeWidth="1.6" />
          <circle cx="146" cy="262" r="17" fill="rgba(6,8,12,0.96)" stroke={dir.ivory} strokeWidth="3" />
          <circle cx="146" cy="262" r="6" fill={dir.accent2} />
          <circle cx="258" cy="262" r="17" fill="rgba(6,8,12,0.96)" stroke={dir.ivory} strokeWidth="3" />
          <circle cx="258" cy="262" r="6" fill={dir.accent2} />
          <line x1="126" y1="226" x2="286" y2="226" stroke="rgba(244,240,232,0.2)" strokeWidth="1.4" />
          <rect x="286" y="242" width="16" height="7" rx="2" fill={dir.muted} />
          <circle cx="292" cy="236" r="4.5" fill={dir.accent} opacity={door} />
          <text x="204" y="278" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.06em" fill={dir.accent2}>RUBICON</text>
        </g>

        <g>
          <ellipse cx="386" cy="276" rx="62" ry="5" fill="rgba(0,0,0,0.4)" />
          <circle cx="338" cy="262" r="20" fill="rgba(6,8,12,0.96)" stroke={dir.ivory} strokeWidth="3" />
          <circle cx="436" cy="262" r="20" fill="rgba(6,8,12,0.96)" stroke={dir.ivory} strokeWidth="3" />
          <circle cx="338" cy="262" r="7" fill="none" stroke={dir.accent2} strokeWidth="2" />
          <circle cx="436" cy="262" r="7" fill="none" stroke={dir.accent2} strokeWidth="2" />
          <path d="M338 262 L366 224 L410 224 L436 262 M366 224 L388 262 L410 224 M366 224 L354 212 H342 M410 224 L418 204 H442" fill="none" stroke={dir.accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="390" cy="220" rx="25" ry="11" fill="rgba(217,180,74,0.35)" stroke={dir.accent} strokeWidth="2" />
          <rect x="342" y="210" width="32" height="9" rx="4.5" fill="rgba(244,240,232,0.28)" stroke={dir.accent2} strokeWidth="1.2" />
          <path d="M388 250 L428 256 H448" fill="none" stroke={dir.accent2} strokeWidth="3.4" strokeLinecap="round" />
          <line x1="442" y1="204" x2="456" y2="204" stroke={dir.accent2} strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="452" cy="214" r="4.5" fill={dir.accent} opacity={door} />
          <text x="386" y="278" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.06em" fill={dir.accent2}>HARLEY</text>
        </g>

        <g transform={`translate(0 ${doorY})`}>
          {Array.from({ length: 15 }, (_, i) => (
            <rect key={i} x="100" y={112 + i * 12} width="360" height="10.5" fill={i % 2 === 0 ? "rgba(244,240,232,0.10)" : "rgba(244,240,232,0.06)"} stroke="rgba(244,240,232,0.18)" strokeWidth="0.8" />
          ))}
          <rect x="100" y="112" width="360" height="6" fill={dir.accent2} opacity="0.5" />
        </g>
      </g>

      <g transform="rotate(-6 48 152)">
        <rect x="22" y="120" width="52" height="66" rx="2" fill="rgba(232,225,210,0.9)" stroke="rgba(6,8,12,0.4)" strokeWidth="1.2" />
        <rect x="28" y="128" width="28" height="4" fill="rgba(6,8,12,0.6)" />
        <rect x="28" y="138" width="38" height="2.2" fill="rgba(6,8,12,0.35)" />
        <rect x="28" y="145" width="30" height="2.2" fill="rgba(6,8,12,0.35)" />
        <rect x="28" y="152" width="36" height="2.2" fill="rgba(6,8,12,0.35)" />
        <rect x="28" y="159" width="22" height="2.2" fill="rgba(6,8,12,0.35)" />
        <rect x="26" y={126 + scan} width="44" height="3" fill={dir.danger} opacity="0.85" />
        <circle cx="64" cy="174" r="5" fill="none" stroke={dir.danger} strokeWidth="1.5" />
      </g>
      <text x="48" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" letterSpacing="0.08em" fill={dir.accent2}>LHKPN</text>
      <text x="48" y="226" textAnchor="middle" fontFamily={FONT.mono} fontSize="10.5" fill={dir.muted}>2023</text>

      <g>
        <rect x="504" y="272" width="12" height="12" fill={dir.muted} opacity="0.7" />
        <rect x="588" y="272" width="12" height="12" fill={dir.muted} opacity="0.7" />
        <rect x="496" y="148" width="114" height="126" rx="6" fill="rgba(6,8,12,0.9)" stroke={dir.accent} strokeWidth="3" />
        <rect x="506" y="158" width="94" height="106" rx="4" fill="rgba(244,240,232,0.05)" stroke={dir.accent2} strokeWidth="1.6" />
        <rect x="500" y="170" width="6" height="18" rx="2" fill={dir.accent2} />
        <rect x="500" y="226" width="6" height="18" rx="2" fill={dir.accent2} />
        <circle cx="554" cy="206" r="16" fill="rgba(6,8,12,0.95)" stroke={dir.ivory} strokeWidth="2.4" />
        <g transform={`rotate(${t * 0.9} 554 206)`}>
          <line x1="554" y1="193" x2="554" y2="219" stroke={dir.accent2} strokeWidth="2" />
          <line x1="541" y1="206" x2="567" y2="206" stroke={dir.accent2} strokeWidth="2" />
          <circle cx="554" cy="196" r="2.6" fill={dir.ivory} />
        </g>
        <rect x="530" y="238" width="48" height="8" rx="4" fill={dir.accent2} />
        <circle cx="522" cy="242" r="3" fill={dir.ivory} opacity="0.7" />
        <text x="553" y="140" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.1em" fill={dir.accent2}>BRANKAS</text>
      </g>

      {Array.from({ length: 8 }, (_, i) => {
        const ct = ((((t - 22) / 52 + i * 0.13) % 1) + 1) % 1;
        const cx = 452 + (554 - 452) * ct;
        const cy = 250 - Math.sin(ct * Math.PI) * 44 - ct * 38;
        const op = t > 20 ? Math.sin(Math.min(1, ct * 1.06) * Math.PI * 0.94) * 0.95 : 0;
        return (
          <g key={i} opacity={op}>
            <circle cx={cx} cy={cy} r="6" fill={dir.accent} stroke="rgba(6,8,12,0.55)" strokeWidth="1" />
            <circle cx={cx} cy={cy} r="2.6" fill="none" stroke={dir.accent2} strokeWidth="1.4" />
          </g>
        );
      })}

      <g transform={`translate(552 82) rotate(4) scale(${0.85 + 0.15 * stamp})`} opacity={stamp}>
        <rect x="-60" y="-34" width="120" height="68" rx="4" fill="rgba(216,59,75,0.08)" stroke={dir.danger} strokeWidth="2.4" />
        <text x="0" y="-15" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.05em" fill={dir.danger}>VONIS · PN TIPIKOR</text>
        <line x1="-46" y1="-8" x2="46" y2="-8" stroke="rgba(216,59,75,0.5)" strokeWidth="1.2" />
        <text x="-20" y="24" textAnchor="middle" fontFamily={FONT.serif} fontSize="30" fill={dir.danger}>14</text>
        <text x="30" y="21" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" letterSpacing="0.05em" fill={dir.ivory}>TAHUN</text>
      </g>

      <text x="553" y="300" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" fill={dir.danger}>DITAHAN 2023</text>
      <text x="553" y="316" textAnchor="middle" fontFamily={FONT.mono} fontSize="10" fill={dir.muted}>GRATIFIKASI &amp; TPPU</text>
      <text x="553" y="332" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" fill={dir.accent2}>VONIS 2024</text>
      <text x="18" y="322" fontFamily={FONT.mono} fontSize="10" fill={dir.muted}>{(c.places[1]?.label ?? "Pengadilan Tipikor Jakarta").toUpperCase()}</text>
      <text x="18" y="340" fontFamily={FONT.mono} fontSize="10" fill={dir.muted}>{chapter.dateLabel.toUpperCase()}</text>
    </Shell>
  );
}


export const SvgAnimation = RafaelAlunGratifikasiDiagram;
