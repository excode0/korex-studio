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
        <rect x="1" y="1" width="638" height="4" fill={dir.accent} opacity={p * 0.85} />
        <text x="18" y="28" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" letterSpacing="0.12em" fill={dir.accent2} opacity={p}>{title}</text>
        <text x="622" y="28" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.1em" fill={dir.muted} opacity={p}>{note}</text>
        <g opacity={p}>{children}</g>
      </svg>
    </div>
  );
}

const holes: Array<[number, number]> = [[264, 171], [237, 189], [277, 207], [255, 225]];
const contacts: Array<[number, number]> = [[98, 133], [98, 155], [134, 133], [134, 155]];

export function EKtpSetyaNovantoDiagram({ c, chapter, dur, w, h, at = 16, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const a = dir.accent, a2 = dir.accent2, dg = dir.danger, iv = dir.ivory, mt = dir.muted, pn = dir.panel, pp = dir.paper;
  const slideRaw = interpolate(frame, [at + 6, at + 48], [0, 1], clamp);
  const cardEase = 1 - Math.pow(1 - slideRaw, 3);
  const cardX = (1 - cardEase) * -360;
  const coinStage = interpolate(frame, [at + 46, at + 68], [0, 1], clamp);
  const v17 = interpolate(frame, [at + 66, at + 114], [0, 1.7], clamp);
  const v23 = interpolate(frame, [at + 84, at + 136], [0, 2.3], clamp);
  const s17 = v17.toFixed(1).replace(".", ",");
  const s23 = v23.toFixed(1).replace(".", ",");
  const ringR = 26 + ((frame * 0.7) % 18);
  return (
    <Shell title="SATU KARTU UNTUK SEMUA WARGA" note="SKEMA ILUSTRASI" dir={dir} w={w} h={h} at={at}>
      <text x="22" y="52" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" letterSpacing="0.06em" fill={a2}>{c.yearLabel.toUpperCase()} · PROYEK e-KTP</text>

      <g transform="rotate(-7 256 154)" opacity={0.5 * cardEase}>
        <rect x="104" y="74" width="304" height="160" rx="10" fill={pn} stroke={a2} strokeWidth="1.6" />
        <rect x="118" y="90" width="276" height="5" rx="2" fill={a2} opacity="0.25" />
        <rect x="118" y="204" width="120" height="5" rx="2" fill={a2} opacity="0.18" />
      </g>
      <g transform="rotate(-3.5 256 154)" opacity={0.72 * cardEase}>
        <rect x="90" y="82" width="312" height="164" rx="10" fill={pn} stroke={a2} strokeWidth="1.6" />
        <rect x="104" y="96" width="284" height="5" rx="2" fill={a2} opacity="0.25" />
        <rect x="104" y="214" width="150" height="5" rx="2" fill={a2} opacity="0.18" />
      </g>

      <g transform={`translate(${cardX} 0)`} opacity={Math.min(1, slideRaw * 2.2)}>
        <rect x="78" y="90" width="318" height="168" rx="10" fill={pp} stroke={a} strokeWidth="2.2" />
        <path d="M 88 90 L 386 90 Q 396 90 396 100 L 396 116 L 78 116 L 78 100 Q 78 90 88 90 Z" fill={pn} />
        <text x="90" y="108" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.06em" fill={iv}>REPUBLIK INDONESIA · KARTU TANDA PENDUDUK</text>

        <circle cx="116" cy="144" r={ringR} fill="none" stroke={a} strokeWidth="1.5" opacity={0.55 * (1 - (ringR - 26) / 18)} />
        <rect x="94" y="128" width="44" height="32" rx="5" fill={a} stroke={pn} strokeWidth="1.5" />
        <line x1="116" y1="128" x2="116" y2="160" stroke={pn} strokeWidth="1.4" />
        <line x1="94" y1="144" x2="138" y2="144" stroke={pn} strokeWidth="1.4" />
        <rect x="102" y="136" width="13" height="16" rx="2" fill="none" stroke={pn} strokeWidth="1.3" />
        {contacts.map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="3" fill={a2} opacity={0.3 + 0.7 * Math.abs(Math.sin(frame * 0.2 - i * 0.8))} />
        ))}

        <rect x="94" y="166" width="54" height="64" rx="2" fill="rgba(6,8,12,0.92)" stroke={pn} strokeWidth="1.4" />
        <circle cx="121" cy="186" r="9" fill={a2} opacity="0.78" />
        <path d="M 102 228 Q 106 203 121 203 Q 136 203 140 228 Z" fill={a2} opacity="0.78" />

        <text x="162" y="146" fontFamily={FONT.display} fontWeight="800" fontSize="28" fill={pn}>e-KTP</text>
        <text x="162" y="160" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.08em" fill={pn} opacity="0.62">KARTU ELEKTRONIK · NIK</text>

        <rect x="162" y="168" width="92" height="6" rx="1" fill={pn} opacity="0.35" />
        <rect x="274" y="168" width="70" height="6" rx="1" fill={pn} opacity="0.35" />
        <rect x="162" y="186" width="64" height="6" rx="1" fill={pn} opacity="0.35" />
        <rect x="248" y="186" width="96" height="6" rx="1" fill={pn} opacity="0.35" />
        <rect x="162" y="204" width="104" height="6" rx="1" fill={pn} opacity="0.35" />
        <rect x="288" y="204" width="56" height="6" rx="1" fill={pn} opacity="0.35" />
        <rect x="162" y="222" width="80" height="6" rx="1" fill={pn} opacity="0.35" />
        <rect x="268" y="222" width="76" height="6" rx="1" fill={pn} opacity="0.35" />
        {holes.map(([hx, hy], i) => (
          <circle key={i} cx={hx} cy={hy} r="6.5" fill="none" stroke={dg} strokeWidth="1.4" strokeDasharray="2 2" opacity={0.6 + 0.4 * Math.abs(Math.sin(frame * 0.12 + i))} />
        ))}
        <text x="162" y="244" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.05em" fill={dg}>DATA KOSONG · SALAH CETAK</text>
        <text x="384" y="244" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={pn} opacity="0.55">2012</text>
      </g>

      <g opacity={Math.min(1, cardEase * 2)}>
        <path d="M 396 174 Q 434 112 486 222" fill="none" stroke={a2} strokeWidth="1.8" strokeDasharray="5 6" strokeDashoffset={-frame * 0.9} opacity="0.5" />
        {Array.from({ length: 7 }, (_, i) => {
          const t = ((((frame - at - 46) / 46 + i / 7) % 1) + 1) % 1;
          const x = (1 - t) * (1 - t) * 396 + 2 * (1 - t) * t * 434 + t * t * 486;
          const y = (1 - t) * (1 - t) * 174 + 2 * (1 - t) * t * 112 + t * t * 222;
          return (
            <g key={i} transform={`translate(${x} ${y})`} opacity={coinStage * (0.55 + 0.45 * Math.sin(t * Math.PI))}>
              <circle cx="0" cy="0" r="6" fill={a} stroke={pn} strokeWidth="1.5" />
              <circle cx="0" cy="0" r="2.6" fill="none" stroke={pn} strokeWidth="1.2" opacity="0.65" />
            </g>
          );
        })}

        <rect x="464" y="252" width="154" height="8" rx="2" fill={a2} opacity="0.42" />
        <rect x="472" y="244" width="138" height="8" rx="2" fill={a2} opacity="0.26" />
        {Array.from({ length: 7 }, (_, i) => (
          <rect key={i} x={480 + i * 18} y="200" width="7" height="44" fill={a2} opacity="0.78" />
        ))}
        <rect x="470" y="188" width="142" height="12" rx="1" fill={a2} opacity="0.88" />
        <path d="M 480 188 Q 543 132 606 188 Z" fill={a} opacity="0.24" stroke={a} strokeWidth="2" />
        <path d="M 543 158 L 505 188 M 543 158 L 543 188 M 543 158 L 581 188" fill="none" stroke={a} strokeWidth="1.2" opacity="0.55" />
        <line x1="543" y1="150" x2="543" y2="158" stroke={a} strokeWidth="2" />
        <circle cx="543" cy="148" r="3" fill={a} />
        <rect x="430" y="246" width="22" height="14" rx="1" fill={pn} stroke={a2} strokeWidth="1.5" />
        <line x1="441" y1="246" x2="441" y2="236" stroke={a} strokeWidth="1.8" />
        <circle cx="441" cy="234" r="2.6" fill={a} />
        <text x="543" y="276" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" letterSpacing="0.06em" fill={a2}>DPR · SENAYAN</text>
        <text x="543" y="314" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="26" fill={dg}>2018</text>
        <text x="543" y="331" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" letterSpacing="0.06em" fill={iv}>VONIS 15 TAHUN</text>
      </g>

      <text x="78" y="294" fontFamily={FONT.mono} fontWeight="700" fontSize="25" fill={a}>{s17} JUTA KTP</text>
      <text x="78" y="324" fontFamily={FONT.mono} fontWeight="700" fontSize="28" fill={dg}>Rp {s23} TRILIUN</text>
      <text x="78" y="340" fontFamily={FONT.mono} fontSize="10.5" letterSpacing="0.05em" fill={mt}>PROYEK RP 5,9 T · KERUGIAN NEGARA</text>
    </Shell>
  );
}


export const SvgAnimation = EKtpSetyaNovantoDiagram;
