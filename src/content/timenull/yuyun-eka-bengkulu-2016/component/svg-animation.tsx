import React from "react";
import { useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import type { ArtDirection } from "../../../../remotion/premium/art-direction";

const ease = (v: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, v)), 3);
const fadeIn = (frame: number, start: number, len = 18) => ease((frame - start) / len);
const fit = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);

type Pt = [number, number];
const roadAt = (s: number): Pt => {
  const p0: Pt = [92, 274];
  const p1: Pt = [160, 270];
  const p2: Pt = [206, 242];
  const p3: Pt = [372, 234];
  const u = 1 - s;
  const a = u * u * u;
  const b = 3 * u * u * s;
  const c = 3 * u * s * s;
  const d = s * s * s;
  return [a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1]];
};

function Palm({ dir, x, base, height, p, sway }: { dir: ArtDirection; x: number; base: number; height: number; p: number; sway: number }) {
  const topX = x + sway * 5;
  const topY = base - height;
  const fronds: Array<[number, number, number, number]> = [
    [-26, -8, -46, 10],
    [26, -8, 46, 10],
    [-22, -18, -44, -22],
    [22, -18, 44, -22],
    [-12, -24, -20, -42],
    [12, -24, 20, -42],
  ];
  return (
    <g opacity={p}>
      <path d={`M${x} ${base} Q${x + sway * 2} ${base - height * 0.5} ${topX} ${topY}`} fill="none" stroke={dir.muted} strokeWidth="2.6" strokeLinecap="round" />
      <circle cx={topX} cy={topY} r="3" fill={dir.accent} />
      {fronds.map(([mx, my, ex, ey], i) => (
        <path key={i} d={`M${topX} ${topY} Q${topX + mx} ${topY + my} ${topX + ex} ${topY + ey}`} fill="none" stroke={i % 2 === 0 ? dir.accent : dir.accent2} strokeWidth="2" strokeLinecap="round" />
      ))}
    </g>
  );
}

function Figure({ x, y, scale, color, p, step }: { x: number; y: number; scale: number; color: string; p: number; step: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={p}>
      <circle cx="0" cy="-24" r="4.4" fill={color} />
      <path d="M-5.5 -19 Q0 -21.5 5.5 -19 L7 -5 H-7 Z" fill={color} />
      <path d={`M-3 -5 L${-3 - step * 4} 6 M3 -5 L${3 + step * 4} 6`} stroke={color} strokeWidth="2.2" strokeLinecap="round" />
    </g>
  );
}

export function SvgAnimation({ c, chapter, dur, w, h, at = 16, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const t = Math.max(0, frame - at);
  const prog = Math.min(1, t / Math.max(1, dur - at));
  const panelIn = fadeIn(frame, at, 16);

  const hiVerdict = chapter.id === "bab-3" || chapter.id === "vonis";
  const hiState = chapter.id === "bab-2";
  const hiLaw = chapter.id === "bab-4";
  const hiWarn = chapter.id === "bab-5" || chapter.id === "sesudahnya" || chapter.id === "tribute";
  const caseHot = chapter.id === "bab-1" || chapter.id === "prolog";
  const clip = "yuyun-tableau-clip";

  const walk = ease(Math.min(1, prog / 0.55));
  const s = 0.12 + walk * 0.73;
  const pt = roadAt(s);
  const pt2 = roadAt(Math.min(1, s + 0.02));
  const dx = pt2[0] - pt[0];
  const dy = pt2[1] - pt[1];
  const len = Math.max(0.001, Math.hypot(dx, dy));
  const nx = -dy / len;
  const ny = dx / len;
  const figScale = 0.98 - s * 0.26;
  const stepA = Math.sin(t * 0.38) * Math.max(0, 1 - walk * 1.08);
  const stepB = Math.sin(t * 0.38 + 1.7) * Math.max(0, 1 - walk * 1.08);

  const chipP = fadeIn(frame, at + 24, 16);
  const chipPulse = 0.7 + 0.3 * Math.sin(t * 0.16);
  const blockP0 = fadeIn(frame, at + 8, 18);
  const blockP1 = fadeIn(frame, at + 18, 18);
  const blockP2 = fadeIn(frame, at + 28, 18);

  const palms: Array<{ x: number; base: number; height: number }> = [
    { x: 204, base: 254, height: 72 },
    { x: 236, base: 258, height: 90 },
    { x: 266, base: 252, height: 78 },
    { x: 298, base: 258, height: 96 },
    { x: 326, base: 250, height: 82 },
    { x: 348, base: 256, height: 88 },
  ];

  return (
    <div style={{ width: w, height: h }}>
      <svg viewBox="0 0 640 360" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style={{ display: "block" }}>
        <defs>
          <clipPath id={clip}>
            <rect x="20" y="50" width="372" height="250" rx="10" />
          </clipPath>
        </defs>
        <rect x="1" y="1" width="638" height="358" rx="12" fill={dir.panel} stroke={dir.muted} strokeWidth="1" strokeOpacity="0.35" opacity={panelIn} />

        <g opacity={panelIn}>
          <text x="22" y="31" fontFamily={FONT.mono} fontWeight="700" fontSize="12" letterSpacing="0.12em" fill={dir.accent}>DESA KASIE KASUBUN · KEBUN SAWIT</text>
          <text x="618" y="31" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.05em" fill={dir.muted}>ILUSTRASI · {fit(chapter.dateLabel.toUpperCase(), 32)}</text>
        </g>

        <g opacity={panelIn}>
          <rect x="20" y="50" width="372" height="250" rx="10" fill={dir.inkDeep} stroke={dir.muted} strokeWidth="1" strokeOpacity="0.45" />
          <g clipPath={`url(#${clip})`}>
            <g opacity={fadeIn(frame, at + 4, 14)}>
              <text x="32" y="72" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.07em" fill={dir.accent}>DUA SAHABAT PERGI MENGAJI</text>
              <circle cx="36" cy="85" r="3.2" fill={dir.accent} />
              <text x="44" y="89" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={dir.ivory}>YUYUN · 14</text>
              <circle cx="118" cy="85" r="3.2" fill={dir.accent2} />
              <text x="126" y="89" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={dir.ivory}>EKA · 16</text>
            </g>

            <g opacity={chipP}>
              <rect x="286" y="60" width="94" height="22" rx="5" fill={dir.panel} stroke={dir.danger} strokeWidth="1.2" opacity={caseHot ? chipPulse : 0.9} />
              <text x="333" y="75" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.05em" fill={dir.danger}>TIDAK PULANG</text>
            </g>

            <path d="M24 252 C 120 240 220 248 388 236 L388 300 L24 300 Z" fill={dir.panel} stroke={dir.muted} strokeWidth="1" strokeOpacity="0.35" />

            {palms.map((pm, i) => (
              <Palm key={i} dir={dir} x={pm.x} base={pm.base} height={pm.height} p={fadeIn(frame, at + 8 + i * 3, 16)} sway={Math.sin(t * 0.03 + i * 0.9)} />
            ))}

            <g opacity={fadeIn(frame, at + 4, 16)}>
              <rect x="46" y="216" width="56" height="34" fill={dir.inkDeep} stroke={dir.accent} strokeWidth="1.5" strokeOpacity="0.8" />
              <polygon points="40,216 74,192 108,216" fill={dir.panel} stroke={dir.accent} strokeWidth="1.5" strokeLinejoin="round" />
              <rect x="62" y="226" width="14" height="12" rx="1" fill={dir.paper} opacity="0.85" />
              <rect x="84" y="232" width="9" height="18" rx="1" fill={dir.panel} stroke={dir.muted} strokeWidth="1" />

              <rect x="112" y="228" width="34" height="22" fill={dir.inkDeep} stroke={dir.muted} strokeWidth="1.3" strokeOpacity="0.8" />
              <polygon points="107,228 129,210 151,228" fill={dir.panel} stroke={dir.accent} strokeWidth="1.3" strokeOpacity="0.8" strokeLinejoin="round" />
              <rect x="124" y="236" width="9" height="8" fill={dir.paper} opacity="0.5" />
            </g>

            <g opacity={fadeIn(frame, at + 10, 16)}>
              <path d="M32 174 Q38 170 44 174 V184 Q38 180 32 184 Z M44 174 Q50 170 56 174 V184 Q50 180 44 184 Z" fill="none" stroke={dir.accent2} strokeWidth="1.4" strokeLinejoin="round" />
              <text x="62" y="182" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.06em" fill={dir.accent2}>MENGAJI</text>
            </g>

            <g opacity={fadeIn(frame, at + 6, 16)}>
              <path d="M92 274 C160 270 206 242 372 234" fill="none" stroke={dir.muted} strokeWidth="24" strokeOpacity="0.32" strokeLinecap="round" />
              <path d="M92 274 C160 270 206 242 372 234" fill="none" stroke={dir.paper} strokeWidth="1.3" strokeOpacity="0.5" strokeDasharray="6 8" strokeDashoffset={-t * 0.5} />
            </g>

            <g opacity={fadeIn(frame, at + 12, 14)}>
              <Figure x={pt[0] - nx * 4.4} y={pt[1] - ny * 4.4} scale={figScale} color={dir.accent} p={1} step={stepA} />
              <Figure x={pt[0] + nx * 4.4} y={pt[1] + ny * 4.4} scale={figScale} color={dir.accent2} p={1} step={stepB} />
            </g>
          </g>
        </g>

        <g opacity={panelIn}>
          <rect x="408" y="50" width="212" height="250" rx="10" fill={dir.inkDeep} stroke={dir.accent} strokeWidth="1" strokeOpacity="0.45" />
          <text x="422" y="71" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" letterSpacing="0.1em" fill={dir.accent}>HUKUM &amp; KEBIJAKAN</text>

          <g opacity={blockP0} transform={`translate(${(1 - blockP0) * 10} 0)`}>
            {hiVerdict ? (
              <>
                <rect x="418" y="84" width="194" height="76" rx="6" fill={dir.accent} opacity="0.11" />
                <rect x="418" y="88" width="2.6" height="68" rx="1.3" fill={dir.danger} />
              </>
            ) : null}
            <text x="426" y="126" fontFamily={FONT.serif} fontSize="40" fill={dir.accent2}>7</text>
            <text x="464" y="102" fontFamily={FONT.display} fontWeight="800" fontSize="12.5" letterSpacing="0.02em" fill={dir.ivory}>PELAKU DEWASA</text>
            <text x="464" y="117" fontFamily={FONT.display} fontWeight="800" fontSize="12.5" letterSpacing="0.02em" fill={dir.ivory}>DIVONIS</text>
            <rect x="424" y="132" width="88" height="20" rx="10" fill="none" stroke={dir.danger} strokeWidth="1.3" />
            <text x="468" y="146" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.02em" fill={dir.danger}>HUKUMAN MATI</text>
            <rect x="518" y="132" width="88" height="20" rx="10" fill="none" stroke={dir.accent} strokeWidth="1.3" />
            <text x="562" y="146" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.02em" fill={dir.accent}>SEUMUR HIDUP</text>
          </g>

          <line x1="422" y1="166" x2="606" y2="166" stroke={dir.muted} strokeWidth="1" opacity="0.35" />

          <g opacity={blockP1} transform={`translate(${(1 - blockP1) * 10} 0)`}>
            {hiState ? (
              <>
                <rect x="418" y="171" width="194" height="42" rx="6" fill={dir.accent} opacity="0.11" />
                <rect x="418" y="175" width="2.6" height="34" rx="1.3" fill={dir.danger} />
              </>
            ) : null}
            <text x="424" y="188" fontFamily={FONT.display} fontWeight="800" fontSize="13" fill={dir.accent2}>1 ANAK</text>
            <text x="480" y="187" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.03em" fill={dir.ivory}>DIPROSES TERPISAH</text>
            <text x="424" y="205" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.04em" fill={hiState ? dir.accent2 : dir.muted}>PRESIDEN MENINJAU LOKASI</text>
          </g>

          <line x1="422" y1="216" x2="606" y2="216" stroke={dir.muted} strokeWidth="1" opacity="0.35" />

          <g opacity={blockP2} transform={`translate(${(1 - blockP2) * 10} 0)`}>
            <rect x="420" y="224" width="188" height="62" rx="7" fill={hiLaw ? dir.accent : dir.panel} fillOpacity={hiLaw ? 0.14 : 1} stroke={hiLaw ? dir.danger : dir.accent2} strokeWidth="1.3" strokeOpacity="0.7" />
            {hiLaw ? <rect x="420" y="228" width="2.6" height="54" rx="1.3" fill={dir.danger} /> : null}
            <text x="432" y="246" fontFamily={FONT.display} fontWeight="800" fontSize="14" letterSpacing="0.03em" fill={dir.accent2}>UU KEBIRI</text>
            <text x="596" y="246" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" fill={dir.accent}>PP 11/2017</text>
            <text x="432" y="262" fontFamily={FONT.mono} fontWeight="700" fontSize="10" letterSpacing="0.04em" fill={dir.ivory}>KEBIHIRAN KIMIA</text>
            <text x="432" y="277" fontFamily={FONT.mono} fontWeight="500" fontSize="10" letterSpacing="0.04em" fill={dir.muted}>PERPPU 1/2016</text>
          </g>
        </g>

        <g opacity={panelIn}>
          <rect x="20" y="308" width="600" height="40" rx="8" fill={dir.inkDeep} stroke={hiWarn ? dir.danger : dir.accent} strokeWidth={hiWarn ? 1.6 : 1} strokeOpacity="0.55" />
          <polygon points="36,341 46,319 56,341" fill="none" stroke={hiWarn ? dir.danger : dir.accent2} strokeWidth="1.8" strokeLinejoin="round" />
          <line x1="46" y1="327" x2="46" y2="334" stroke={hiWarn ? dir.danger : dir.accent2} strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="46" cy="338" r="1.4" fill={hiWarn ? dir.danger : dir.accent2} />
          <text x="68" y="333" fontFamily={FONT.mono} fontWeight="700" fontSize="12" letterSpacing="0.06em" fill={hiWarn ? dir.danger : dir.accent2}>JANGAN BERPEGIAN MALAM SENDIRIAN</text>
          <text x="606" y="333" textAnchor="end" fontFamily={FONT.mono} fontWeight="500" fontSize="10" letterSpacing="0.03em" fill={dir.muted}>DESA KASIE KASUBUN</text>
        </g>
      </svg>
    </div>
  );
}
