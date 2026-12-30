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

export function PenganiayaanDavidOzoraDiagram({ c, chapter, dur, w, h, at = 16, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = Math.max(0, frame - at);
  const place = (c.places[0]?.label.split(",")[0] ?? "Pesanggrahan").toUpperCase();
  const date = (c.milestones[0]?.dateLabel ?? "20 Februari 2023").toUpperCase();
  const recOn = Math.floor(t / 9) % 2 === 0 ? 1 : 0.18;
  const waves = Array.from({ length: 20 }, (_, i) => 5 + Math.abs(Math.sin(t * 0.21 + i * 0.72)) * 22 + (i % 5 === 2 ? 8 : 0));
  const progress = Math.min(1, t / Math.max(1, dur - at));
  const span = Math.max(80, Math.min(190, dur - at - 40));
  const rise = interpolate(frame, [at + 34, at + 34 + span], [0, 1], CLAMP);
  const clipW = 368 * rise;
  const stampPop = Math.min(1, Math.max(0, spring({ frame: Math.max(0, frame - at - 84), fps, config: { damping: 12, stiffness: 160 } })));
  const knockPhase = (t % 34) / 34;
  const knock = Math.pow(Math.max(0, Math.sin(knockPhase * Math.PI * 2)), 8);
  const gavelRot = -32 + knock * 28;
  const ribbon = interpolate(frame, [at + 18, at + 40], [0, 1], CLAMP);
  const curve = "M236 178 H330 C392 178 424 150 476 136 C522 124 566 114 604 110";

  return (
    <Shell title="PESANGGRAHAN · VIDEO & VONIS" dir={dir} w={w} h={h} at={at}>
      <rect x="54" y="52" width="148" height="236" rx="18" fill="rgba(6,8,12,0.92)" stroke={dir.accent} strokeWidth="3" />
      <rect x="66" y="68" width="124" height="196" rx="8" fill="rgba(244,240,232,0.05)" stroke="rgba(244,240,232,0.18)" strokeWidth="1.2" />
      <rect x="112" y="58" width="32" height="5" rx="2.5" fill={dir.muted} />
      <circle cx="80" cy="86" r="4.2" fill={dir.danger} opacity={recOn} />
      <text x="90" y="90" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" fill={dir.danger} opacity={0.5 + 0.5 * recOn}>REC</text>
      <text x="182" y="90" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={dir.ivory} opacity="0.85">VIDEO</text>
      {waves.map((hh, i) => (
        <rect key={i} x={76 + i * 5.4} y={142 - hh / 2} width="3" height={hh} rx="1.5" fill={i % 3 === 1 ? dir.accent2 : dir.ivory} opacity="0.9" />
      ))}
      <line x1="76" y1="232" x2="182" y2="232" stroke="rgba(244,240,232,0.25)" strokeWidth="2" />
      <line x1="76" y1="232" x2={76 + 104 * progress} y2="232" stroke={dir.accent2} strokeWidth="2.4" />
      <circle cx="80" cy="248" r="5" fill={dir.accent2} opacity="0.9" />
      <text x="92" y="252" fontFamily={FONT.mono} fontSize="10" fill={dir.ivory} opacity="0.82">20 FEB 2023</text>
      <text x="128" y="310" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" letterSpacing="0.08em" fill={dir.accent2}>{place}</text>
      <text x="128" y="328" textAnchor="middle" fontFamily={FONT.mono} fontSize="10.5" fill={dir.ivory}>{date}</text>

      <g opacity={ribbon}>
        <path d="M234 52 H404 V80 H234 L246 66 Z" fill="rgba(72,185,167,0.14)" stroke={dir.accent} strokeWidth="1.6" />
        <text x="326" y="71" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" letterSpacing="0.1em" fill={dir.accent}>PULIH PELAN</text>
      </g>
      <text x="236" y="98" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.08em" fill={dir.muted}>EKG PEMULIHAN</text>
      <path d={curve} fill="none" stroke="rgba(244,240,232,0.22)" strokeWidth="2.2" strokeDasharray="5 6" />
      <clipPath id="do-rec-clip">
        <rect x="236" y="88" width={clipW} height="116" />
      </clipPath>
      <g clipPath="url(#do-rec-clip)">
        <path d={curve} fill="none" stroke={dir.accent2} strokeWidth="4" strokeLinecap="round" />
      </g>
      <line x1="238" y1="178" x2="330" y2="178" stroke={dir.accent2} strokeWidth="2" strokeDasharray="4 10" strokeDashoffset={-t * 2} opacity="0.55" />
      <circle cx="604" cy="110" r="6" fill={dir.accent2} opacity={rise} />
      <circle cx="604" cy="110" r="13" fill="none" stroke={dir.accent2} strokeWidth="1.6" opacity={0.45 * rise} />
      <text x="240" y="200" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" fill={dir.muted}>KOMA</text>
      <path d="M330 178 L330 188" stroke="rgba(244,240,232,0.28)" strokeWidth="1.6" />

      <rect x="276" y="292" width="88" height="10" rx="3" fill="rgba(244,240,232,0.16)" stroke={dir.muted} strokeWidth="1.4" />
      <g transform={`translate(310 246) rotate(${gavelRot})`}>
        <rect x="-24" y="-12" width="48" height="18" rx="4" fill={dir.danger} stroke="rgba(244,240,232,0.4)" strokeWidth="1.4" />
        <rect x="-30" y="-10" width="8" height="14" rx="2" fill={dir.accent} />
        <rect x="22" y="-10" width="8" height="14" rx="2" fill={dir.accent} />
        <rect x="-4" y="4" width="8" height="48" rx="4" fill={dir.accent2} />
      </g>
      {knock > 0.55 ? (
        <g opacity={knock} stroke={dir.accent} strokeWidth="1.8" strokeLinecap="round">
          <line x1="264" y1="290" x2="256" y2="282" />
          <line x1="258" y1="296" x2="248" y2="296" />
          <line x1="372" y1="290" x2="380" y2="282" />
          <line x1="378" y1="296" x2="388" y2="296" />
        </g>
      ) : null}
      <text x="320" y="216" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.08em" fill={dir.accent2}>PUTUSAN</text>
      <text x="320" y="330" textAnchor="middle" fontFamily={FONT.mono} fontSize="10" fill={dir.muted}>PN JAKARTA SELATAN</text>

      <g transform={`translate(540 258) rotate(-4) scale(${0.86 + 0.14 * stampPop})`} opacity={stampPop}>
        <rect x="-86" y="-50" width="172" height="94" rx="5" fill="rgba(216,59,75,0.08)" stroke={dir.danger} strokeWidth="2.4" />
        <text x="0" y="-30" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.08em" fill={dir.danger}>VONIS · SEPTEMBER 2023</text>
        <line x1="-68" y1="-21" x2="68" y2="-21" stroke="rgba(216,59,75,0.5)" strokeWidth="1.2" />
        <text x="-34" y="26" textAnchor="middle" fontFamily={FONT.serif} fontSize="40" fill={dir.danger}>12</text>
        <text x="32" y="22" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" letterSpacing="0.06em" fill={dir.ivory}>TAHUN</text>
      </g>
      <text x="622" y="344" textAnchor="end" fontFamily={FONT.mono} fontSize="10" fill={dir.muted}>{chapter.dateLabel.toUpperCase()}</text>
    </Shell>
  );
}


export const SvgAnimation = PenganiayaanDavidOzoraDiagram;
