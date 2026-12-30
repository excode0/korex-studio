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

export function VinaCirebonDiagram({ c, chapter, dur, w, h, at = 16, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = Math.max(0, frame - at);
  const CELL_W = 56, GAP = 6, X0 = 44, Y0 = 68, H_CELL = 116, STEP = CELL_W + GAP;
  const signText = (c.places[0]?.label.split(",")[0] ?? "Jalan Perjuangan").toUpperCase();
  const doorT = interpolate(frame, [at + 86, at + 118], [0, 1], CLAMP);
  const reveal = interpolate(doorT, [0.32, 1], [0, 1], CLAMP);
  const leafScale = Math.max(0.06, 1 - doorT * 0.94);
  const blink = 0.4 + 0.6 * Math.pow(0.5 + 0.5 * Math.sin(t * 0.2), 1.6);
  const dEnd = Math.max(at + 140, Math.min(at + 190, dur - 24));
  const doss = Math.min(1, Math.max(0, spring({ frame: Math.max(0, frame - (dEnd - 34)), fps, config: { damping: 14, stiffness: 165 } })));
  const lamp = 0.78 + 0.22 * Math.sin(t * 0.06);

  return (
    <Shell title="JALAN PERJUANGAN · DELAPAN NAMA" dir={dir} w={w} h={h} at={at}>
      <rect x="1" y="38" width="638" height="246" fill="rgba(6,8,12,0.25)" />
      <rect x="36" y="60" width="568" height="132" rx="4" fill="rgba(6,8,12,0.62)" stroke="rgba(244,240,232,0.18)" strokeWidth="1.4" />

      {Array.from({ length: 8 }, (_, i) => {
        const x = X0 + i * STEP;
        const lit = interpolate(frame, [at + 14 + i * 9, at + 26 + i * 9], [0, 1], CLAMP);
        const pulse = 0.82 + 0.18 * Math.sin(t * 0.12 + i);
        return (
          <g key={i}>
            <rect x={x} y={Y0} width={CELL_W} height={H_CELL} fill="rgba(6,8,12,0.92)" stroke={lit > 0.5 ? dir.accent : dir.muted} strokeWidth="2.2" opacity={0.45 + 0.55 * lit} />
            <rect x={x + 2} y={Y0 + 2} width={CELL_W - 4} height={H_CELL - 4} fill={dir.danger} opacity={0.18 * lit * pulse} />
            <g opacity={Math.min(1, lit * 1.4)} transform={`translate(${x} ${Y0}) scale(1 ${0.18 + 0.82 * lit}) translate(${-x} ${-Y0})`}>
              {[0, 1, 2, 3].map((b) => (
                <line key={b} x1={x + 11 + b * 11.4} y1={Y0 + 5} x2={x + 11 + b * 11.4} y2={Y0 + H_CELL - 5} stroke={lit > 0.5 ? dir.accent : dir.muted} strokeWidth="2.4" />
              ))}
              <line x1={x + 6} y1={Y0 + 58} x2={x + 50} y2={Y0 + 58} stroke={dir.accent} strokeWidth="2" opacity="0.75" />
            </g>
            <circle cx={x + CELL_W / 2} cy={Y0 + H_CELL + 6} r={2.2} fill={lit > 0.5 ? dir.accent : dir.muted} opacity={0.6 * lit} />
          </g>
        );
      })}

      <text x="289" y="209" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" letterSpacing="0.08em" fill={dir.accent2}>8 TERPIDANA</text>
      <text x="289" y="224" textAnchor="middle" fontFamily={FONT.mono} fontSize="10" letterSpacing="0.04em" fill={dir.muted}>VONIS 2017 · INKRAH</text>

      <rect x="540" y={Y0} width={CELL_W} height={H_CELL} fill="rgba(6,8,12,0.96)" stroke={dir.accent2} strokeWidth="2.4" />
      <rect x="544" y={Y0 + 4} width={CELL_W - 8} height={H_CELL - 8} fill={dir.danger} opacity={0.12 * reveal} />
      <g opacity={reveal}>
        <circle cx="568" cy="132" r="10" fill="rgba(244,240,232,0.18)" stroke={dir.muted} strokeWidth="1.4" />
        <path d="M548 178 Q550 153 568 151 Q586 153 588 178 Z" fill="rgba(244,240,232,0.14)" stroke={dir.muted} strokeWidth="1.4" />
        <text x="568" y="143" textAnchor="middle" fontFamily={FONT.serif} fontSize="34" fill={dir.danger} opacity={blink}>?</text>
      </g>
      <g transform={`translate(${596 - 596 * leafScale} 0) scale(${leafScale} 1)`}>
        <rect x="540" y={Y0} width={CELL_W} height={H_CELL} rx="2" fill={dir.panel} stroke={dir.accent} strokeWidth="2.4" />
        <line x1="568" y1={Y0 + 6} x2="568" y2={Y0 + H_CELL - 6} stroke="rgba(244,240,232,0.2)" strokeWidth="1.4" />
        <circle cx="584" cy={Y0 + 60} r="3.4" fill={dir.accent2} />
        <rect x="547" y={Y0 + 14} width="14" height="4" rx="2" fill="rgba(244,240,232,0.18)" />
      </g>
      <text x="568" y="209" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" letterSpacing="0.04em" fill={dir.danger}>1 NAMA DIBURU</text>

      <rect x="1" y="286" width="638" height="73" fill="rgba(137,147,163,0.09)" />
      <line x1="1" y1="286" x2="639" y2="286" stroke="rgba(244,240,232,0.2)" strokeWidth="1.5" />
      <line x1="16" y1="320" x2="624" y2="320" stroke={dir.accent2} strokeWidth="2.5" strokeDasharray="26 20" strokeDashoffset={-t * 1.4} opacity="0.45" />
      <text x="622" y="346" textAnchor="end" fontFamily={FONT.mono} fontSize="10" fill={dir.muted}>{chapter.dateLabel.toUpperCase()}</text>

      <line x1="52" y1="258" x2="52" y2="286" stroke={dir.muted} strokeWidth="4" />
      <rect x="28" y="228" width="176" height="30" rx="3" fill="rgba(6,8,12,0.92)" stroke={dir.accent2} strokeWidth="2" />
      <circle cx="38" cy="243" r="2.2" fill={dir.accent2} />
      <circle cx="194" cy="243" r="2.2" fill={dir.accent2} />
      <text x="116" y="248" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.06em" fill={dir.ivory}>{signText}</text>
      <rect x="42" y="259" width="84" height="19" rx="2" fill="rgba(6,8,12,0.9)" stroke={dir.muted} strokeWidth="1.4" />
      <text x="84" y="273" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.1em" fill={dir.accent2}>CIREBON</text>

      <polygon points="386,222 406,222 444,288 334,288" fill="rgba(244,240,232,0.07)" opacity={lamp} />
      <circle cx="396" cy="216" r="24" fill={dir.accent} opacity={0.12 * lamp} />
      <line x1="368" y1="286" x2="368" y2="212" stroke={dir.muted} strokeWidth="3.5" />
      <path d="M368 212 Q380 202 396 212" fill="none" stroke={dir.muted} strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="396" cy="216" rx="12" ry="5" fill={dir.accent} />

      <g opacity={doss} transform={`translate(0 ${(1 - doss) * 10}) rotate(-2 509 247)`}>
        <rect x="420" y="219" width="184" height="62" rx="3" fill="rgba(232,225,210,0.06)" stroke="rgba(232,225,210,0.2)" strokeWidth="1.2" />
        <rect x="414" y="214" width="184" height="62" rx="3" fill="rgba(6,8,12,0.94)" stroke={dir.accent2} strokeWidth="2" />
        <text x="426" y="236" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" letterSpacing="0.06em" fill={dir.accent2}>PRAPERADILAN</text>
        <text x="586" y="252" textAnchor="end" fontFamily={FONT.serif} fontSize="26" fill={dir.accent}>2024</text>
        <text x="426" y="264" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={dir.ivory}>PN BANDUNG · JULI 2024</text>
      </g>
    </Shell>
  );
}


export const SvgAnimation = VinaCirebonDiagram;
