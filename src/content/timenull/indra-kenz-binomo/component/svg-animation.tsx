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

export function IndraKenzBinomoDiagram({ c, chapter, dur, w, h, at = 16, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = (f: number) => Math.min(1, Math.max(0, spring({ frame: Math.max(0, frame - f), fps, config: { damping: 14, stiffness: 170 } })));
  const ramp = (a: number, b: number) => interpolate(frame, [a, b], [0, 1], clamp);
  const t = Math.max(0, frame - at);
  const riseP = ramp(at + 8, at + 44);
  const crashP = ramp(at + 50, at + 68);
  const peak = pop(at + 44);
  const crashDot = pop(at + 68);
  const card = pop(at + 6);
  const cuffs = pop(at + 48);
  const count83 = Math.round(interpolate(frame, [at + 14, at + 56], [0, 83000], clamp));
  const blink = 0.5 + 0.5 * Math.abs(Math.sin(t * 0.22));
  const bellPulse = (t % 40) / 40;
  const cuffPulse = (t % 52) / 52;
  const carX = interpolate(frame, [at + 15, Math.max(at + 80, dur - 20)], [0, 56], clamp);
  const crashRing = (t % 36) / 36;

  const palette = [dir.accent, dir.accent2, dir.ivory, dir.muted, dir.danger];
  const dots: Array<{ x: number; y: number; c: string; p: number }> = [];
  for (let r = 0; r < 8; r++) {
    for (let col = 0; col < 12; col++) {
      const x = 27 + col * 13.5 + (r % 2) * 4;
      const y = 250 + r * 10.5 + ((col * 7 + r * 3) % 5);
      const p = interpolate(frame, [at + 16 + (r * 3 + col) * 0.35, at + 34 + (r * 3 + col) * 0.35], [0, 1], clamp);
      dots.push({ x, y, c: palette[(col + r * 2) % palette.length], p });
    }
  }

  return (
    <Shell title="BINOMO — SKEMA PENIPUAN INVESTASI" dir={dir} w={w} h={h} at={at}>
      <g opacity={card}>
        <rect x="204" y="50" width="16" height="56" fill="rgba(6,8,12,0.8)" />
        <rect x="24" y="46" width="196" height="64" rx="8" fill="rgba(6,8,12,0.9)" />
        <rect x="24" y="46" width="196" height="64" rx="8" fill="none" stroke={dir.danger} strokeWidth="2" opacity={0.35 + 0.65 * blink} />
        <circle cx="44" cy="72" r={11 + bellPulse * 12} fill="none" stroke={dir.danger} strokeWidth="1.5" opacity={(1 - bellPulse) * 0.7} />
        <circle cx="44" cy="72" r="9" fill={dir.danger} opacity={0.28} />
        <path d="M 39 75 Q 39 65 44 64 Q 49 65 49 75 Z" fill={dir.ivory} />
        <circle cx="44" cy="78" r="1.9" fill={dir.ivory} />
        <text x="61" y="70" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.06em" fill={dir.accent2}>VONIS · PN TANGERANG</text>
        <text x="61" y="95" fontFamily={FONT.serif} fontSize="23" fill={dir.danger}>10 TAHUN</text>
        <text x="208" y="70" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" fill={dir.accent2}>2022</text>
      </g>

      <text x="24" y="150" fontFamily={FONT.serif} fontSize="34" fill={dir.accent}>{count83.toLocaleString("id-ID")}</text>
      <text x="26" y="168" fontFamily={FONT.mono} fontWeight="700" fontSize="12" letterSpacing="0.14em" fill={dir.accent2}>ORANG</text>
      <text x="26" y="184" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.08em" fill={dir.muted}>VERSI DAKWAAN</text>
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r="2.3" fill={d.c} opacity={0.35 + 0.55 * d.p} />
      ))}

      <ellipse cx="320" cy="176" rx="104" ry="134" fill={dir.accent} opacity="0.05" />
      <rect x="238" y="46" width="164" height="258" rx="24" fill="rgba(6,8,12,0.92)" stroke={dir.accent2} strokeWidth="2.6" />
      <rect x="402" y="108" width="3.5" height="26" rx="1.7" fill={dir.accent2} opacity="0.6" />
      <rect x="250" y="64" width="140" height="226" rx="12" fill="rgba(244,240,232,0.035)" stroke="rgba(244,240,232,0.14)" strokeWidth="1.2" />
      <rect x="306" y="52" width="28" height="5" rx="2.5" fill="rgba(244,240,232,0.25)" />
      <rect x="310" y="294" width="20" height="3" rx="1.5" fill="rgba(244,240,232,0.25)" />
      <text x="320" y="94" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="18" letterSpacing="0.06em" fill={dir.accent}>BINOMO</text>
      <rect x="296" y="101" width="48" height="2" fill={dir.accent} opacity="0.5" />

      {[128, 164, 200, 236].map((y) => (
        <line key={y} x1="258" y1={y} x2="384" y2={y} stroke="rgba(244,240,232,0.09)" strokeWidth="1" />
      ))}
      <path d="M262 238 L276 226 L288 230 L302 206 L316 212 L330 182 L346 156 L360 128" fill="none" stroke={dir.accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - riseP} />
      <path d="M360 128 L368 188 L376 236 L382 264" fill="none" stroke={dir.danger} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - crashP} />
      <circle cx="360" cy="128" r="10" fill={dir.accent} opacity={0.22 * peak} />
      <circle cx="360" cy="128" r="4.5" fill={dir.accent} opacity={peak} />
      {crashDot > 0 ? <circle cx="382" cy="264" r={6 + crashRing * 16} fill="none" stroke={dir.danger} strokeWidth="1.5" opacity={(1 - crashRing) * 0.7 * crashDot} /> : null}
      <circle cx="382" cy="264" r="4.5" fill={dir.danger} opacity={crashDot} />
      <rect x="282" y="272" width="76" height="20" rx="10" fill="none" stroke={dir.accent} strokeWidth="1.4" />
      <text x="320" y="286" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.08em" fill={dir.accent}>AFILIASI</text>

      <g opacity={cuffs}>
        <circle cx="526" cy="136" r="52" fill={dir.accent2} opacity="0.06" />
        <circle cx="526" cy="136" r={46 + cuffPulse * 18} fill="none" stroke={dir.accent2} strokeWidth="1.5" opacity={(1 - cuffPulse) * 0.5} />
        <g transform="translate(526 130) rotate(-12)">
          <circle cx="-24" cy="0" r="18" fill="none" stroke={dir.accent2} strokeWidth="5" />
          <circle cx="-24" cy="0" r="12.5" fill="none" stroke="rgba(244,240,232,0.2)" strokeWidth="1.2" />
          <circle cx="24" cy="10" r="18" fill="none" stroke={dir.accent2} strokeWidth="5" />
          <circle cx="24" cy="10" r="12.5" fill="none" stroke="rgba(244,240,232,0.2)" strokeWidth="1.2" />
          <path d="M -7 1 L 7 8" stroke={dir.accent2} strokeWidth="4.5" strokeLinecap="round" strokeDasharray="4 3" />
          <path d="M -42 -8 L -36 -5 M -44 0 L -38 0 M -42 8 L -36 5" stroke={dir.ivory} strokeWidth="1.6" opacity="0.6" />
        </g>
        <text x="526" y="198" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.08em" fill={dir.accent2}>BARESKRIM · FEB 2022</text>
      </g>

      <line x1="408" y1="344" x2="624" y2="344" stroke="rgba(244,240,232,0.16)" strokeWidth="1.6" strokeDasharray="10 8" />
      <g transform={`translate(${430 + carX} 298)`}>
        <line x1="-28" y1="20" x2="-10" y2="20" stroke={dir.accent} strokeWidth="2" opacity="0.4" strokeLinecap="round" />
        <line x1="-34" y1="27" x2="-12" y2="27" stroke={dir.accent} strokeWidth="2" opacity="0.3" strokeLinecap="round" />
        <path d="M 0 26 L 8 18 L 36 14 L 58 4 L 96 6 L 128 16 L 146 21 L 150 27 L 150 34 L 0 34 Z" fill={dir.ivory} opacity="0.94" stroke="rgba(6,8,12,0.7)" strokeWidth="1.2" />
        <path d="M 8 25 L 142 25" stroke={dir.accent} strokeWidth="2.4" opacity="0.85" />
        <path d="M 56 8 L 94 10 L 116 18 L 50 18 Z" fill="rgba(6,8,12,0.78)" />
        <circle cx="34" cy="34" r="10" fill="rgba(6,8,12,0.95)" stroke={dir.accent2} strokeWidth="2.5" />
        <circle cx="34" cy="34" r="3.5" fill={dir.accent2} />
        <circle cx="114" cy="34" r="10" fill="rgba(6,8,12,0.95)" stroke={dir.accent2} strokeWidth="2.5" />
        <circle cx="114" cy="34" r="3.5" fill={dir.accent2} />
        <rect x="142" y="19" width="7" height="5" rx="1" fill={dir.accent} />
      </g>
      <text x="500" y="356" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.06em" fill={dir.accent2}>SUPERCAR DISITA</text>
    </Shell>
  );
}


export const SvgAnimation = IndraKenzBinomoDiagram;
