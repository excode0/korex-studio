import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { TNDiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/bangka-tin-mines-2022.jpg";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const LINE = "rgba(242,239,233,0.18)";
/** Diagram piktoral per bab — 720×360, mekanisme dijelaskan lewat gambar, teks hanya label pendek + angka. */
export function TimahHarveyMoeisDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const a = dir.accent, a2 = dir.accent2, dg = dir.danger, iv = dir.ivory, mt = dir.muted;
  const t = Math.max(0, frame - at);
  const p = interpolate(t, [0, 40], [0, 1], clamp);
  const p2 = interpolate(t, [14, 54], [0.2, 1], clamp);
  const pulse = 0.55 + 0.45 * Math.sin(frame * 0.13);

  switch (chapter.id) {
    case "prolog": {
      return (
        <Shell title="DUA VONIS" note="23 DES 2024 → 13 FEB 2025" dir={dir} w={w} h={h} at={at}>
          <text x="70" y="105" fontFamily={FONT.mono} fontWeight="700" fontSize="13.5" letterSpacing="0.1em" fill={mt}>PERTAMA</text>
          <text x="62" y="188" fontFamily={FONT.mono} fontWeight="700" fontSize="82" fill={a2} opacity={p2}>6,5</text>
          <text x="205" y="188" fontFamily={FONT.mono} fontWeight="700" fontSize="22" fill={iv}>THN</text>
          <line x1="70" y1="205" x2="300" y2="205" stroke={LINE} strokeWidth="2" />
          <text x="70" y="235" fontFamily={FONT.mono} fontSize="13" fill={a2}>52 HARI</text>

          <circle cx="360" cy="180" r="54" fill="rgba(229,72,77,0.10)" stroke={dg} strokeWidth="2" strokeDasharray="7 6" />
          <text x="360" y="172" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="21" fill={dg}>×3</text>
          <text x="360" y="198" textAnchor="middle" fontFamily={FONT.mono} fontSize="12" fill={mt}>BANDING</text>

          <text x="438" y="105" fontFamily={FONT.mono} fontWeight="700" fontSize="13.5" letterSpacing="0.1em" fill={mt}>BANDING</text>
          <text x="430" y="188" fontFamily={FONT.mono} fontWeight="700" fontSize="82" fill={a} opacity={p2}>20</text>
          <text x="560" y="188" fontFamily={FONT.mono} fontWeight="700" fontSize="22" fill={iv}>THN</text>
          <line x1="438" y1="205" x2="668" y2="205" stroke={LINE} strokeWidth="2" />
          <text x="438" y="235" fontFamily={FONT.mono} fontSize="13" fill={a}>INKRAH</text>
        </Shell>
      );
    }

    case "bab-1": {
      return (
        <Shell title="BIJIH JADI KONTRAK" note="2015–2022" dir={dir} w={w} h={h} at={at}>
          <image href={assetUrl(photo1)} x={0} y={52} width={720} height={308} preserveAspectRatio="xMidYMid slice" opacity={0.5 * p2} />
          <rect x={0} y={52} width={720} height={308} fill={dir.inkDeep} opacity={0.42 * p2} />
          {/* open-pit mine, stepped benches */}
          <polygon points="36,288 214,288 192,238 58,238 78,192 172,192 154,150 76,150" fill="#2A2438" stroke={a2} strokeWidth="2" opacity={p2} />
          <path d="M58 238 H192 M78 192 H172 M76 150 H154" stroke={a2} strokeWidth="2" opacity={0.75 * p2} fill="none" />
          <path d="M70 262 L150 262 L134 214 L178 214 L160 168" fill="none" stroke={iv} strokeWidth="3" opacity={0.5 * p2} />
          <polygon points="190,288 214,288 202,268" fill={a2} opacity={0.8 * p2} />
          <polygon points="214,288 236,288 226,272" fill={a2} opacity={0.65 * p2} />
          <text x="112" y="318" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={mt}>TAMBANG ILEGAL</text>

          {/* conveyor with moving ore */}
          <line x1="205" y1="250" x2="365" y2="205" stroke="#3A3348" strokeWidth="14" strokeLinecap="round" />
          {[0.15, 0.35, 0.55, 0.75, 0.92].map((u) => (
            <circle key={u} cx={205 + 160 * u} cy={250 - 45 * u} r="4" fill={iv} opacity={0.55 * p2} />
          ))}
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const u = ((frame * 0.006 + i * 0.17) % 1);
            return <circle key={i} cx={205 + 160 * u} cy={250 - 45 * u - 8} r="5" fill={a2} opacity={0.95 * p2} />;
          })}
          <polygon points="365,205 348,196 348,214" fill={a2} opacity={p2} />

          {/* smelter factory */}
          <g opacity={p2}>
            <rect x="385" y="192" width="150" height="76" fill={a} opacity="0.9" />
            <rect x="406" y="146" width="18" height="50" fill={a} />
            <rect x="442" y="132" width="16" height="64" fill={a} />
            <polygon points="385,192 460,162 535,192" fill={a} opacity="0.75" />
            {[402, 430, 458, 486, 514].map((x) => <rect key={x} x={x} y="214" width="14" height="14" fill={dir.ink} opacity="0.55" />)}
            <circle cx="415" cy={126 - 4 * pulse} r="9" fill={iv} opacity={0.28 + 0.16 * pulse} />
            <circle cx="450" cy={112 - 5 * pulse} r="12" fill={iv} opacity={0.22 + 0.14 * pulse} />
            <circle cx="478" cy={128 - 3 * pulse} r="8" fill={iv} opacity={0.2 + 0.12 * pulse} />
          </g>
          <text x="460" y="292" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={a}>SEWA SMELTER</text>

          {/* contract paper + CSR stamp */}
          <line x1="535" y1="226" x2="560" y2="222" stroke={a2} strokeWidth="3" strokeDasharray="6 5" />
          <g transform="rotate(-4 618 206)" opacity={p2}>
            <rect x="560" y="164" width="118" height="86" fill={iv} stroke={dg} strokeWidth="2" />
            <rect x="574" y="180" width="70" height="7" fill="#9AA3B2" />
            <rect x="574" y="196" width="90" height="7" fill="#9AA3B2" />
            <rect x="574" y="212" width="56" height="7" fill="#9AA3B2" />
            <g transform="rotate(-12 642 228)">
              <circle cx="642" cy="228" r="23" fill="none" stroke={dg} strokeWidth="3" />
              <text x="642" y="235" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="17" fill={dg}>CSR</text>
            </g>
          </g>
        </Shell>
      );
    }

    case "bab-2": {
      return (
        <Shell title="DUA ANGKA" note="27 MARET 2024" dir={dir} w={w} h={h} at={at}>
          <image href={assetUrl(photo1)} x={0} y={52} width={720} height={308} preserveAspectRatio="xMidYMid slice" opacity={0.45 * p2} />
          <rect x={0} y={52} width={720} height={308} fill={dir.inkDeep} opacity={0.45 * p2} />
          <text x="36" y="104" fontFamily={FONT.mono} fontWeight="700" fontSize="54" fill={a2}>±Rp 271 T</text>
          <text x="38" y="130" fontFamily={FONT.mono} fontWeight="700" fontSize="13.5" letterSpacing="0.08em" fill={mt}>EKOLOGIS</text>
          <text x="38" y="152" fontFamily={FONT.mono} fontSize="11.5" fill={mt}>TAKSIRAN AHLI · BUKAN VONIS</text>
          {/* cratered landscape */}
          <g opacity={p2}>
            <ellipse cx="168" cy="232" rx="128" ry="36" fill="#241F30" stroke={a2} strokeWidth="2" />
            <ellipse cx="168" cy="232" rx="92" ry="25" fill="#1C1826" stroke={a2} strokeWidth="1.5" opacity="0.85" />
            <ellipse cx="168" cy="232" rx="54" ry="15" fill="#14101C" stroke={a2} strokeWidth="1.5" opacity="0.9" />
            <path d="M168 232 L108 208 M168 232 L205 205 M168 232 L238 240 M168 232 L120 256 M168 232 L220 260" stroke={iv} strokeWidth="1.6" opacity="0.45" fill="none" />
            <g>
              <rect x="250" y="248" width="36" height="14" fill={a} />
              <rect x="258" y="234" width="16" height="14" fill={a} />
              <path d="M286 252 L306 230 L320 248" fill="none" stroke={a} strokeWidth="4" strokeLinecap="round" />
              <circle cx="260" cy="266" r="5" fill={iv} />
              <circle cx="280" cy="266" r="5" fill={iv} />
            </g>
          </g>
          <text x="168" y="318" textAnchor="middle" fontFamily={FONT.mono} fontSize="12.5" fill={mt}>BANGKA BELITUNG</text>

          {/* coin stacks, proportional */}
          <line x1="392" y1="286" x2="688" y2="286" stroke={LINE} strokeWidth="2" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <ellipse key={`t${i}`} cx="462" cy={278 - i * 16} rx="54" ry="12" fill={a2} stroke="#0A0D12" strokeWidth="1.5" opacity={i < 7 * p ? 0.92 : 0.18} />
          ))}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <ellipse key={`r${i}`} cx="596" cy={278 - i * 14} rx="54" ry="12" fill={dg} stroke="#0A0D12" strokeWidth="1.5" opacity={i < 8 * p ? 0.92 : 0.18} />
          ))}
          <text x="462" y="160" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="24" fill={a2}>±271 T</text>
          <text x="596" y="142" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="24" fill={dg}>±300 T</text>
          <text x="462" y="318" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>EKOLOGIS</text>
          <text x="596" y="318" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>TOTAL</text>
        </Shell>
      );
    }

    case "bab-3": {
      const hammer = interpolate(t, [8, 24, 34], [-30, 6, 0], clamp);
      const wVonis = 420 * (6.5 / 12) * p;
      return (
        <Shell title="PALU PERTAMA" note="23 DESEMBER 2024" dir={dir} w={w} h={h} at={at}>
          <circle cx="127" cy="254" r={16 + 44 * p2} fill="none" stroke={a2} strokeWidth="2.5" opacity={0.7 * (1 - p2 * 0.55)} />
          <g transform={`translate(127 196) rotate(${hammer})`}>
            <rect x="-9" y="-18" width="18" height="86" rx="4" fill={a} />
            <rect x="-54" y="-60" width="108" height="42" rx="6" fill={iv} stroke={a} strokeWidth="3" />
            <line x1="-54" y1="-39" x2="54" y2="-39" stroke={a} strokeWidth="3" />
          </g>
          <rect x="48" y="250" width="158" height="16" fill={a2} opacity="0.9" />
          <text x="127" y="296" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={mt}>PN TIPIKOR</text>

          <text x="252" y="104" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={mt}>TUNTUTAN</text>
          <rect x="252" y="114" width="420" height="42" fill="rgba(244,240,232,0.08)" />
          <rect x="252" y="114" width={420 * p} height="42" fill={dg} opacity="0.82" />
          <text x="658" y="144" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="24" fill={iv}>12 THN</text>

          <text x="252" y="188" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={mt}>VONIS</text>
          <rect x="252" y="198" width="420" height="58" fill="rgba(244,240,232,0.08)" />
          <rect x="252" y="198" width={wVonis} height="58" fill={a} />
          <text x="268" y="240" fontFamily={FONT.mono} fontWeight="700" fontSize="32" fill={dir.ink}>6,5 THN</text>

          <ellipse cx="282" cy="300" rx="27" ry="8" fill={a2} />
          <ellipse cx="282" cy="310" rx="27" ry="8" fill={a2} opacity="0.85" />
          <ellipse cx="282" cy="320" rx="27" ry="8" fill={a2} opacity="0.7" />
          <text x="322" y="318" fontFamily={FONT.mono} fontWeight="700" fontSize="22" fill={a2}>Rp 210 M</text>
          <text x="516" y="318" fontFamily={FONT.mono} fontWeight="700" fontSize="17" fill={iv}>DENDA 1 M</text>
        </Shell>
      );
    }

    case "bab-4": {
      const angle = interpolate(t, [10, 50], [-10, 13], clamp);
      return (
        <Shell title="BERAT BERBALIK" note="13 FEBRUARI 2025" dir={dir} w={w} h={h} at={at}>
          <polygon points="338,292 382,292 360,240" fill={mt} opacity={p2} />
          <rect x="320" y="292" width="80" height="9" fill={mt} opacity={p2} />
          <g transform={`rotate(${angle} 360 228)`} opacity={p2}>
            <rect x="76" y="220" width="568" height="13" rx="6" fill={iv} opacity="0.9" />
            <rect x="70" y="150" width="110" height="72" fill={a2} stroke="#0A0D12" strokeWidth="2" />
            <text x="125" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="30" fill={dir.ink}>6,5</text>
            <text x="125" y="212" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={dir.ink}>THN</text>
            <rect x="538" y="132" width="142" height="88" fill={dg} stroke="#0A0D12" strokeWidth="2" />
            <text x="609" y="184" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="42" fill={iv}>20</text>
            <text x="609" y="206" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>THN</text>
          </g>

          <g opacity={p2}>
            <ellipse cx="150" cy="330" rx="42" ry="21" fill={a2} />
            <polygon points="140,312 160,312 155,296 145,296" fill={a2} />
            <text x="150" y="338" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="18" fill={dir.ink}>210</text>
            <line x1="205" y1="330" x2="502" y2="330" stroke={iv} strokeWidth="3" />
            <polygon points="522,330 500,320 500,340" fill={iv} />
            <ellipse cx="578" cy="330" rx="56" ry="26" fill={dg} />
            <polygon points="562,308 594,308 586,288 570,288" fill={dg} />
            <text x="578" y="339" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="22" fill={iv}>420</text>
          </g>
        </Shell>
      );
    }

    case "bab-5": {
      const stampOp = interpolate(t, [30, 44], [0, 1], clamp);
      const stampScale = interpolate(t, [30, 44], [1.3, 1], clamp);
      return (
        <Shell title="KASASI DITOLAK" note="25 JUNI 2025" dir={dir} w={w} h={h} at={at}>
          <polygon points="248,124 360,74 472,124" fill="none" stroke={iv} strokeWidth="4" opacity={p2} />
          <rect x="238" y="124" width="244" height="16" fill={a} opacity="0.8" />
          {[258, 298, 338, 378, 418, 452].map((x) => (
            <rect key={x} x={x} y="140" width="18" height="92" fill={a} opacity={0.72 * p2} />
          ))}
          <rect x="228" y="232" width="264" height="14" fill={mt} opacity={p2} />
          <g transform={`rotate(-8 360 188) scale(${stampScale})`} opacity={stampOp}>
            <rect x="248" y="158" width="224" height="60" fill="rgba(229,72,77,0.14)" stroke={dg} strokeWidth="5" />
            <text x="360" y="200" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="34" letterSpacing="0.08em" fill={dg}>DITOLAK</text>
          </g>
          <text x="360" y="292" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="30" fill={a}>20 THN · INKRAH</text>
          <text x="360" y="322" textAnchor="middle" fontFamily={FONT.mono} fontSize="13" fill={mt}>5009 K/Pid.Sus/2025</text>
        </Shell>
      );
    }

    case "vonis": {
      return (
        <Shell title="AMAR FINAL" note="25 JUNI 2025" dir={dir} w={w} h={h} at={at}>
          <rect x="42" y="78" width="252" height="196" fill={dir.panel} stroke={a} strokeWidth="2" />
          <text x="168" y="212" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="104" fill={a}>20</text>
          {[72, 108, 144, 180, 216, 252].map((x) => (
            <rect key={x} x={x} y="78" width="11" height="196" fill={a} opacity={0.5 * p2} />
          ))}
          <text x="168" y="254" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="18" fill={iv}>TAHUN</text>

          <ellipse cx="462" cy="182" rx="98" ry="72" fill={a2} opacity={0.92 * p2} />
          <polygon points="438,118 486,118 474,92 450,92" fill={a2} opacity={p2} />
          <text x="462" y="196" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="36" fill={dir.ink}>Rp 420 M</text>
          <text x="462" y="288" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="16" fill={iv}>SUBSIDER 10 THN</text>

          <g transform="rotate(-12 622 248)" opacity={p2}>
            <circle cx="622" cy="248" r="44" fill="rgba(229,72,77,0.12)" stroke={dg} strokeWidth="4" />
            <text x="622" y="256" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="18" fill={dg}>INKRAH</text>
          </g>
          <text x="360" y="336" textAnchor="middle" fontFamily={FONT.mono} fontSize="12.5" fill={mt}>5009 K/Pid.Sus/2025</text>
        </Shell>
      );
    }

    default: {
      return (
        <Shell title="DUA UKURAN" note="SETELAH PUTUSAN" dir={dir} w={w} h={h} at={at}>
          <text x="36" y="104" fontFamily={FONT.mono} fontWeight="700" fontSize="48" fill={a2}>±Rp 271 T</text>
          <text x="38" y="130" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={mt}>EKOLOGIS</text>
          <g opacity={p2}>
            <ellipse cx="170" cy="224" rx="124" ry="34" fill="#241F30" stroke={a2} strokeWidth="2" />
            <ellipse cx="170" cy="224" rx="88" ry="23" fill="#1C1826" stroke={a2} strokeWidth="1.5" opacity="0.88" />
            <ellipse cx="170" cy="224" rx="52" ry="14" fill="#14101C" stroke={a2} strokeWidth="1.5" />
            <path d="M170 224 L112 202 M170 224 L208 200 M170 224 L242 232 M170 224 L124 248 M170 224 L222 252" stroke={iv} strokeWidth="1.6" opacity="0.45" fill="none" />
          </g>
          <text x="170" y="300" textAnchor="middle" fontFamily={FONT.mono} fontSize="12.5" fill={mt}>BEKAS TAMBANG</text>

          <line x1="382" y1="256" x2="688" y2="256" stroke={LINE} strokeWidth="2" />
          <ellipse cx="468" cy="228" rx="58" ry="34" fill={a} opacity={p2} />
          <polygon points="452,198 484,198 476,180 460,180" fill={a} opacity={p2} />
          <text x="468" y="237" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="22" fill={dir.ink}>420 M</text>
          <g opacity={p2}>
            <rect x="560" y="142" width="112" height="114" fill={iv} stroke={mt} strokeWidth="2" />
            <rect x="560" y="142" width="112" height="20" fill="#C9C2B2" />
            {[580, 600, 620, 640].map((x) => <circle key={x} cx={x} cy="152" r="3" fill="#6B7280" />)}
            <text x="616" y="228" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="68" fill={dg}>?</text>
            <line x1="570" y1="162" x2="662" y2="246" stroke={dg} strokeWidth="5" opacity="0.9" />
          </g>
          <text x="535" y="292" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={mt}>PUTUSAN</text>
        </Shell>
      );
    }
  }
}

export const SvgAnimation = TimahHarveyMoeisDiagram;
