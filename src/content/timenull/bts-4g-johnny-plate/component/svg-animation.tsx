import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { TNDiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/kantor-bakti-kominfo-jakarta.jpg";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const LINE = "rgba(242,239,233,0.18)";
function Tower({ x, y = 258, hgt = 150, on, stroke, a2 }: { x: number; y?: number; hgt?: number; on: boolean; stroke: string; a2: string }) {
  const top = y - hgt;
  return (
    <g>
      <path d={`M ${x - 42} ${y} L ${x} ${top} L ${x + 42} ${y}`} fill="none" stroke={stroke} strokeWidth="4" strokeLinejoin="round" />
      <line x1={x - 31} y1={y - hgt * 0.3} x2={x + 31} y2={y - hgt * 0.3} stroke={stroke} strokeWidth="3" />
      <line x1={x - 20} y1={y - hgt * 0.58} x2={x + 20} y2={y - hgt * 0.58} stroke={stroke} strokeWidth="3" />
      <line x1={x - 42} y1={y} x2={x + 20} y2={top + hgt * 0.58} stroke={a2} strokeWidth="2.5" opacity="0.8" />
      <line x1={x + 42} y1={y} x2={x - 20} y2={top + hgt * 0.58} stroke={a2} strokeWidth="2.5" opacity="0.8" />
      <circle cx={x} cy={top} r="5" fill={on ? "#D83B4B" : "#5B6675"} />
      {!on ? (
        <g stroke="#D83B4B" strokeWidth="4" strokeLinecap="round">
          <line x1={x - 12} y1={top - 22} x2={x + 12} y2={top - 46} />
          <line x1={x + 12} y1={top - 22} x2={x - 12} y2={top - 46} />
        </g>
      ) : null}
    </g>
  );
}

function Person({ x, y, scale = 1, stroke, fill = "rgba(244,240,232,0.14)" }: { x: number; y: number; scale?: number; stroke: string; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <circle cx="0" cy="-42" r="20" fill={fill} stroke={stroke} strokeWidth="2.5" />
      <path d="M-34 42 Q-30 -12 0 -12 Q30 -12 34 42 Z" fill={fill} stroke={stroke} strokeWidth="2.5" />
    </g>
  );
}

/** Ilustrasi piktoral per bab — 720×360, mekanisme lewat gambar, teks hanya label pendek + angka besar. */
export function Bts4gJohnnyPlateDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const a = dir.accent, a2 = dir.accent2, dg = dir.danger, iv = dir.ivory, mt = dir.muted;
  const t = Math.max(0, frame - at);
  const p = interpolate(t, [0, 40], [0, 1], clamp);
  const p2 = interpolate(t, [16, 54], [0.35, 1], clamp);
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.13);

  switch (chapter.id) {
    case "prolog": {
      return (
        <Shell title="SIAPA TANDA TANGAN?" note="KASUS BTS 4G" dir={dir} w={w} h={h} at={at}>
          <text x="36" y="122" fontFamily={FONT.mono} fontWeight="700" fontSize="13.5" fill={mt}>KERUGIAN</text>
          <text x="34" y="176" fontFamily={FONT.mono} fontWeight="700" fontSize="44" fill={dg}>±Rp 8,03 T</text>
          <path d="M54 214 Q210 256 360 214 Q470 184 560 154" fill="none" stroke={dg} strokeWidth="4" strokeDasharray="8 7" opacity={0.8 * p2} />
          {[120, 220, 320, 420].map((x, i) => (
            <path key={x} d={`M ${x} ${232 - i * 10} q 4 16 -2 28`} fill="none" stroke={dg} strokeWidth="3" opacity={0.55 * p2} />
          ))}
          <Tower x={600} y={286} hgt={168} on={false} stroke={a} a2={a2} />
          <text x="600" y="318" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={mt}>Sinyal hilang</text>
        </Shell>
      );
    }

    case "bab-1": {
      const towers = [96, 224, 352, 480, 608];
      return (
        <Shell title="JANJI 3T" note="2020–2022" dir={dir} w={w} h={h} at={at}>
          <image href={assetUrl(photo1)} x={0} y={52} width={720} height={118} preserveAspectRatio="xMidYMid slice" opacity={0.85 * p2} />
          <rect x={0} y={52} width={720} height={118} fill={dir.inkDeep} opacity={0.32 * p2} />
          <line x1="28" y1="258" x2="692" y2="258" stroke="rgba(244,240,232,0.35)" strokeWidth="2" />
          <rect x="28" y="258" width="664" height="44" fill="#101820" opacity="0.75" />
          {towers.map((x, i) => {
            const on = (i === 0 || i === 3) ? p > 0.3 + i * 0.05 : false;
            return (
              <g key={x} opacity={0.35 + 0.65 * p2}>
                <Tower x={x} y={258} hgt={150 + (i % 2) * 14} on={on} stroke={on ? a : "#5B6675"} a2={a2} />
                {on ? (
                  <g fill="none" stroke={a2} strokeWidth="3" opacity={0.45 + 0.45 * pulse}>
                    <path d={`M ${x - 18} ${258 - (150 + (i % 2) * 14) - 22} Q ${x} ${258 - (150 + (i % 2) * 14) - 38} ${x + 18} ${258 - (150 + (i % 2) * 14) - 22}`} />
                    <path d={`M ${x - 30} ${258 - (150 + (i % 2) * 14) - 30} Q ${x} ${258 - (150 + (i % 2) * 14) - 56} ${x + 30} ${258 - (150 + (i % 2) * 14) - 30}`} />
                  </g>
                ) : null}
              </g>
            );
          })}
          <text x="36" y="330" fontFamily={FONT.mono} fontWeight="700" fontSize="38" fill={a}>±4.200</text>
          <text x="238" y="330" fontFamily={FONT.mono} fontSize="15" fill={iv}>TITIK</text>
          <text x="360" y="330" textAnchor="middle" fontFamily={FONT.mono} fontSize="12.5" fill={mt}>5 PAKET → MARK-UP → AUDIT</text>
          {[316, 305, 294, 283].map((cy) => (
            <ellipse key={cy} cx="532" cy={cy} rx="30" ry="9" fill={dg} opacity={p2} />
          ))}
          <text x="576" y="328" fontFamily={FONT.mono} fontWeight="700" fontSize="30" fill={dg}>±8,03 T</text>
        </Shell>
      );
    }

    case "bab-2": {
      return (
        <Shell title="TIGA NAMA" note="17 MEI 2023" dir={dir} w={w} h={h} at={at}>
          {/* calendar */}
          <g opacity={p2}>
            <circle cx="86" cy="104" r="6" fill={iv} />
            <circle cx="122" cy="104" r="6" fill={iv} />
            <circle cx="158" cy="104" r="6" fill={iv} />
            <rect x="52" y="104" width="140" height="176" fill={iv} stroke={mt} strokeWidth="2" />
            <rect x="52" y="104" width="140" height="34" fill={dg} />
            <text x="122" y="190" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="30" fill="#1A1712">MEI</text>
            <text x="122" y="256" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="72" fill="#1A1712">17</text>
          </g>

          <line x1="238" y1="198" x2="690" y2="198" stroke={dg} strokeWidth="3" strokeDasharray="10 7" opacity={0.8 * p2} />
          <Person x={316} y={224} scale={1.12} stroke={a} fill="rgba(217,180,74,0.16)" />
          <g opacity={p2}>
            <circle cx="343" cy="238" r="10" fill="none" stroke={dg} strokeWidth="3" />
            <circle cx="363" cy="238" r="10" fill="none" stroke={dg} strokeWidth="3" />
            <line x1="353" y1="238" x2="353" y2="250" stroke={dg} strokeWidth="3" />
          </g>
          <text x="316" y="292" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="17" fill={a}>JOHNNY</text>
          <text x="316" y="314" textAnchor="middle" fontFamily={FONT.mono} fontSize="12" fill={mt}>MENTERI</text>

          <Person x={472} y={224} scale={1.05} stroke={iv} />
          <text x="472" y="292" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="17" fill={iv}>ANANG</text>
          <text x="472" y="314" textAnchor="middle" fontFamily={FONT.mono} fontSize="12" fill={mt}>BAKTI</text>

          <Person x={620} y={224} scale={1.05} stroke={iv} />
          <text x="620" y="292" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="17" fill={iv}>YOHANIS</text>
          <text x="620" y="314" textAnchor="middle" fontFamily={FONT.mono} fontSize="12" fill={mt}>MORA</text>
        </Shell>
      );
    }

    case "bab-3": {
      return (
        <Shell title="VONIS PERTAMA" note="8 NOV 2023" dir={dir} w={w} h={h} at={at}>
          <rect x="48" y="88" width="308" height="202" fill={dir.panel} stroke={a} strokeWidth="2" opacity={p2} />
          <text x="202" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="104" fill={a}>15</text>
          {[78, 116, 154, 192, 230, 268, 306].map((x) => (
            <rect key={x} x={x} y="88" width="11" height="202" fill={a} opacity={0.5 * p2} />
          ))}
          <text x="202" y="266" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="18" fill={iv}>TAHUN</text>

          <text x="428" y="116" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={mt}>DENDA</text>
          {[0, 1, 2].map((i) => (
            <ellipse key={i} cx="462" cy={168 - i * 15} rx="42" ry="11" fill={a2} opacity={(0.65 + i * 0.15) * p2} />
          ))}
          <text x="522" y="160" fontFamily={FONT.mono} fontWeight="700" fontSize="34" fill={a2}>Rp 1 M</text>

          <text x="428" y="228" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={mt}>UANG PENGGANTI</text>
          <ellipse cx="500" cy="272" rx="66" ry="38" fill={dg} opacity={0.92 * p2} />
          <polygon points="484,240 516,240 508,220 492,220" fill={dg} opacity={p2} />
          <text x="500" y="284" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="24" fill={iv}>15,5 M</text>
        </Shell>
      );
    }

    case "bab-4": {
      const sackScale = interpolate(t, [16, 52], [0.72, 1], clamp);
      return (
        <Shell title="BANDING" note="12 FEB 2024" dir={dir} w={w} h={h} at={at}>
          <rect x="48" y="118" width="104" height="126" fill={dir.panel} stroke={a} strokeWidth="2" opacity={p2} />
          <rect x="196" y="118" width="104" height="126" fill={dir.panel} stroke={a} strokeWidth="2" opacity={p2} />
          <text x="100" y="200" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="48" fill={a}>15</text>
          <text x="248" y="200" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="48" fill={a}>15</text>
          <text x="174" y="198" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="38" fill={iv}>=</text>
          <text x="174" y="286" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={mt}>PENJARA TETAP</text>

          <g opacity={p2}>
            <ellipse cx="438" cy="212" rx="46" ry="34" fill={iv} stroke={mt} strokeWidth="2" />
            <polygon points="424,184 452,184 446,166 430,166" fill={iv} stroke={mt} strokeWidth="2" />
            <text x="438" y="222" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="20" fill="#1A1712">15,5</text>
          </g>
          <line x1="496" y1="204" x2="548" y2="204" stroke={a2} strokeWidth="4" />
          <polygon points="568,204 546,194 546,214" fill={a2} />
          <g transform={`translate(622 206) scale(${sackScale})`} opacity={p2}>
            <ellipse cx="0" cy="0" rx="62" ry="46" fill={a} />
            <polygon points="-17,-42 17,-42 10,-64 -10,-64" fill={a} />
            <text x="0" y="12" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="28" fill={dir.ink}>16,1</text>
          </g>
          <circle cx="650" cy="292" r="25" fill={a2} opacity={p2} />
          <text x="650" y="298" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={dir.ink}>USD</text>
          <text x="540" y="330" textAnchor="middle" fontFamily={FONT.mono} fontSize="12.5" fill={mt}>SUBSIDER 5 THN</text>
        </Shell>
      );
    }

    case "bab-5": {
      return (
        <Shell title="DUA KASASI" note="JULI 2024" dir={dir} w={w} h={h} at={at}>
          <Person x={158} y={196} scale={1.25} stroke={iv} />
          <g transform="rotate(-10 158 222)" opacity={p2}>
            <circle cx="158" cy="222" r="50" fill="rgba(229,72,77,0.10)" stroke={dg} strokeWidth="4" />
            <text x="158" y="230" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="20" fill={dg}>DITOLAK</text>
          </g>
          <text x="158" y="292" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="16" fill={a}>JOHNNY · 15 THN</text>

          <Person x={392} y={196} scale={1.25} stroke={iv} />
          <text x="392" y="292" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="16" fill={iv}>ANANG</text>
          <path d="M392 118 L392 164" stroke={a2} strokeWidth="5" opacity={p2} />
          <polygon points="392,182 380,160 404,160" fill={a2} opacity={p2} />
          <text x="392" y="100" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="26" fill={a2}>18 → 10</text>

          {/* seized car */}
          <g opacity={p2} transform="translate(552 262)">
            <path d="M-64 18 L-48 -12 L-16 -24 L28 -24 L52 -8 L68 18 Z" fill="#1B2533" stroke={iv} strokeWidth="2.5" />
            <circle cx="-34" cy="22" r="11" fill={dir.ink} stroke={iv} strokeWidth="2" />
            <circle cx="38" cy="22" r="11" fill={dir.ink} stroke={iv} strokeWidth="2" />
            <line x1="-78" y1="-26" x2="82" y2="34" stroke={dg} strokeWidth="4" />
          </g>
          <text x="552" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={dg}>SITA</text>
        </Shell>
      );
    }

    case "vonis": {
      return (
        <Shell title="PUTUSAN AKHIR" note="MA" dir={dir} w={w} h={h} at={at}>
          <g transform="rotate(-8 168 190)" opacity={p2}>
            <circle cx="168" cy="190" r="86" fill="rgba(229,72,77,0.08)" stroke={dg} strokeWidth="5" />
            <circle cx="168" cy="190" r="72" fill="none" stroke={dg} strokeWidth="1.5" strokeDasharray="6 5" />
            <text x="168" y="188" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="32" fill={dg}>DITOLAK</text>
            <text x="168" y="214" textAnchor="middle" fontFamily={FONT.mono} fontSize="13" fill={dg}>KASASI · PK</text>
          </g>
          <text x="168" y="312" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="17" fill={iv}>15 THN TETAP</text>

          {[0, 1, 2].map((i) => (
            <rect key={i} x="316" y={84 + i * 82} width="372" height="64" fill="rgba(18,24,33,0.94)" stroke={LINE} strokeWidth="2" opacity={p2} />
          ))}
          <rect x="340" y="102" width="42" height="28" fill={dir.panel} stroke={a} strokeWidth="2" />
          {[348, 360, 372].map((x) => <rect key={x} x={x} y="102" width="4" height="28" fill={a} opacity={0.8} />)}
          <text x="672" y="124" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="26" fill={a}>15 THN</text>
          <text x="340" y="124" fontFamily={FONT.mono} fontSize="13" fill={mt}>PENJARA</text>

          <Person x={362} y={212} scale={0.72} stroke={iv} />
          <text x="386" y="212" fontFamily={FONT.mono} fontWeight="700" fontSize="22" fill={a2}>18 → 10</text>
          <text x="672" y="212" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="20" fill={a2}>THN</text>

          <ellipse cx="360" cy="282" rx="30" ry="20" fill={a2} opacity={p2} />
          <polygon points="350,264 370,264 366,250 354,250" fill={a2} opacity={p2} />
          <text x="672" y="292" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="26" fill={a2}>16,1 M</text>
          <text x="404" y="290" fontFamily={FONT.mono} fontSize="13" fill={mt}>+ USD 10.000</text>
        </Shell>
      );
    }

    default: {
      return (
        <Shell title="DESA 3T" note="SETELAH PUTUSAN" dir={dir} w={w} h={h} at={at}>
          <text x="168" y="98" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="26" fill={a}>DESA</text>
          <text x="168" y="122" textAnchor="middle" fontFamily={FONT.mono} fontSize="13" fill={a2}>belum terhubung</text>
          {[88, 168, 248].map((cx) => (
            <g key={cx} opacity={p2}>
              <rect x={cx - 32} y="196" width="64" height="46" fill="rgba(244,240,232,0.08)" stroke={iv} strokeWidth="2" />
              <polygon points={`${cx - 44},196 ${cx},158 ${cx + 44},196`} fill="rgba(217,180,74,0.22)" stroke={a} strokeWidth="2" />
              <rect x={cx - 7} y="214" width="14" height="28" fill={dir.ink} opacity="0.7" />
            </g>
          ))}

          <path d="M292 208 Q410 112 516 168" fill="none" stroke={a} strokeWidth="3" strokeDasharray="10 8" strokeDashoffset={-frame * 1.1} opacity="0.75" />
          <g stroke={dg} strokeWidth="5" strokeLinecap="round" opacity={p2}>
            <line x1="392" y1="142" x2="416" y2="166" />
            <line x1="416" y1="142" x2="392" y2="166" />
          </g>

          <Tower x={596} y={242} hgt={142} on={false} stroke={a} a2={a2} />
          <text x="596" y="272" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a2}>MENARA</text>
          <text x="360" y="318" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="28" fill={iv}>WARGA MENUNGGU SINYAL</text>
        </Shell>
      );
    }
  }
}

export const SvgAnimation = Bts4gJohnnyPlateDiagram;
