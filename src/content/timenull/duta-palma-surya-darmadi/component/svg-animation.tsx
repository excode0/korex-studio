import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { TNDiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/riau-deforestation-2006.jpg";
import photo2 from "../assets/photos/surya-darmadi.jpg";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const LINE = "rgba(242,239,233,0.18)";
const PALM_COLS = [360, 420, 480, 540, 600, 660];
const PALM_ROWS = [108, 158, 208, 258];
const FOREST = [
  [70, 105], [125, 95], [180, 110], [235, 98], [290, 112],
  [62, 158], [118, 148], [175, 162], [232, 150], [288, 164],
  [76, 212], [132, 202], [188, 216], [246, 204], [296, 218],
  [96, 262], [152, 252], [208, 266], [262, 254],
] as const;

function Palm({ x, y, s = 1, opacity = 1, stroke }: { x: number; y: number; s?: number; opacity?: number; stroke: string }) {
  return (
    <g opacity={opacity} transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 26 L0 -10" stroke={stroke} strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M0 -10 Q -24 -26 -36 -12 M0 -10 Q -14 -30 -4 -36 M0 -10 Q 8 -32 20 -30 M0 -10 Q 26 -26 36 -12" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" fill="none" />
    </g>
  );
}

/** Ilustrasi piktoral per bab — 720×360, mekanisme lewat gambar, teks hanya label pendek + angka besar. */
export function DutaPalmaSuryaDarmadiDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const a = dir.accent, a2 = dir.accent2, dg = dir.danger, iv = dir.ivory, mt = dir.muted;
  const t = Math.max(0, frame - at);
  const p = interpolate(t, [0, 40], [0, 1], clamp);
  const p2 = interpolate(t, [16, 54], [0.35, 1], clamp);

  switch (chapter.id) {
    case "prolog": {
      return (
        <Shell title="DUA ARAH" note="KASASI · 14 SEP 2023" dir={dir} w={w} h={h} at={at}>
          <rect x="52" y="92" width="220" height="150" fill="rgba(18,24,33,0.94)" stroke={a} strokeWidth="2" opacity={p2} />
          <text x="164" y="150" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="44" fill={iv}>15→16</text>
          <text x="164" y="182" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="17" fill={a}>TAHUN</text>
          <path d="M292 167 L392 167" stroke={iv} strokeWidth="4" opacity={p2} />
          <polygon points="412,167 390,156 390,178" fill={iv} opacity={p2} />
          <rect x="432" y="92" width="236" height="150" fill="rgba(229,72,77,0.14)" stroke={dg} strokeWidth="2" strokeDasharray="8 6" opacity={p2} />
          <text x="550" y="162" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="34" fill={dg}>-39,7 T</text>
          <text x="550" y="194" textAnchor="middle" fontFamily={FONT.mono} fontSize="13" fill={mt}>DIHAPUS</text>
        </Shell>
      );
    }

    case "bab-1": {
      return (
        <Shell title="HUTAN JADI SAWIT" note="INDRAGIRI HULU" dir={dir} w={w} h={h} at={at}>
          <text x="150" y="72" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={a2}>HUTAN</text>
          <text x="512" y="72" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={a}>SAWIT</text>

          {/* cleared-land photo under the palm rows (right of boundary) */}
          <image href={assetUrl(photo1)} x={330} y={52} width={390} height={308} preserveAspectRatio="xMidYMid slice" opacity={0.8 * p2} />
          <rect x={330} y={52} width={390} height={308} fill={dir.inkDeep} opacity={0.3 * p2} />

          {/* forest canopy, left */}
          {FOREST.map(([x, y], i) => (
            <g key={i} opacity={0.9 * p2}>
              <ellipse cx={x} cy={y} rx="27" ry="18" fill="#17352F" stroke="#2E6B5E" strokeWidth="1.5" />
              <ellipse cx={x - 10} cy={y - 8} rx="15" ry="10" fill="#1E463E" opacity="0.9" />
            </g>
          ))}

          {/* palm rows replace forest from left to right */}
          {PALM_COLS.map((x, ci) => PALM_ROWS.map((y, ri) => {
            const on = p > ci / PALM_COLS.length + ri * 0.015;
            return <Palm key={`${ci}-${ri}`} x={x} y={y + 24} s={0.95} opacity={on ? 1 : 0.14} stroke={a} />;
          }))}

          {/* boundary + no-permit stamp */}
          <path d="M330 64 L318 140 L338 220 L320 322" fill="none" stroke={dg} strokeWidth="3" strokeDasharray="9 7" opacity={0.95 * p2} />
          <g transform="rotate(-10 337 286)" opacity={p2}>
            <circle cx="337" cy="286" r="25" fill="rgba(229,72,77,0.12)" stroke={dg} strokeWidth="3" />
            <line x1="319" y1="304" x2="355" y2="268" stroke={dg} strokeWidth="4" />
          </g>
          <text x="337" y="330" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={dg}>TANPA PELEPASAN</text>

          <text x="36" y="336" fontFamily={FONT.mono} fontWeight="700" fontSize="38" fill={a}>37.095 ha</text>
        </Shell>
      );
    }

    case "bab-2": {
      const u = (frame * 0.009) % 1;
      const px = 122 + 330 * u;
      const py = 172 - 92 * Math.sin(Math.PI * u);
      return (
        <Shell title="AKHIR BURON" note="15 AGUSTUS 2022" dir={dir} w={w} h={h} at={at}>
          <path d="M 150 176 Q 300 62 452 158" fill="none" stroke={a} strokeWidth="3" strokeDasharray="9 7" strokeDashoffset={-frame * 1.1} opacity="0.85" />
          <circle cx={px} cy={py} r="7" fill={a2} stroke="#0A0D12" strokeWidth="2" />

          <g opacity={p2}>
            <circle cx="112" cy="128" r="23" fill="rgba(244,240,232,0.16)" stroke={iv} strokeWidth="2.5" />
            <path d="M72 216 Q78 158 112 158 Q146 158 152 216 Z" fill="rgba(244,240,232,0.13)" stroke={iv} strokeWidth="2.5" />
            <rect x="156" y="186" width="27" height="21" rx="2" fill="none" stroke={a} strokeWidth="2.5" />
            <path d="M163 186 Q170 175 177 186" fill="none" stroke={a} strokeWidth="2" />
          </g>
          <text x="112" y="250" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="18" fill={dg}>BURON</text>

          <g opacity={p2}>
            <polygon points="500,132 580,94 660,132" fill={a} opacity="0.3" stroke={a} strokeWidth="2" />
            <rect x="502" y="132" width="156" height="12" fill={a} opacity="0.75" />
            {[516, 546, 576, 606, 636].map((x) => <rect key={x} x={x} y="144" width="11" height="62" fill={iv} opacity="0.65" />)}
            <rect x="492" y="206" width="176" height="12" fill={a} opacity="0.6" />
          </g>
          <text x="580" y="250" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="16" fill={a}>KEJAGUNG</text>

          <ellipse cx="92" cy="306" rx="34" ry="10" fill={dg} opacity={p2} />
          <ellipse cx="92" cy="294" rx="34" ry="10" fill={dg} opacity={0.85 * p2} />
          <ellipse cx="92" cy="282" rx="34" ry="10" fill={dg} opacity={0.7 * p2} />
          <text x="140" y="320" fontFamily={FONT.mono} fontWeight="700" fontSize="42" fill={dg}>±78 T</text>
          <text x="330" y="320" fontFamily={FONT.mono} fontSize="13" fill={mt}>DAKWAAN</text>
          <text x="140" y="346" fontFamily={FONT.mono} fontSize="12.5" fill={mt}>KEUANGAN 4,8 T · PEREKONOMIAN 73,9 T</text>
        </Shell>
      );
    }

    case "bab-3": {
      const wRed = 280 * (39.7 / 41.94) * p2;
      const wTeal = 280 * (2.238 / 41.94) * p2;
      return (
        <Shell title="TAGIHAN PN" note="23 FEBRUARI 2023" dir={dir} w={w} h={h} at={at}>
          {/* torn receipt */}
          <g opacity={p2}>
            <path d="M48 72 H372 V258 L352 282 L332 260 L312 282 L292 260 L272 282 L252 260 L232 282 L212 260 L192 282 L172 260 L152 282 L132 260 L112 282 L92 260 L72 282 L48 260 Z" fill={iv} stroke={mt} strokeWidth="2" />
            <text x="210" y="122" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="46" fill="#1A1712">±Rp 42 T</text>
            <rect x="70" y="146" width="280" height="28" fill="#E5DDCB" />
            <rect x="70" y="146" width={wRed} height="28" fill={dg} />
            <rect x={70 + wRed} y="146" width={Math.max(0, wTeal)} height="28" fill={a2} />
            <text x="82" y="166" fontFamily={FONT.mono} fontWeight="700" fontSize="16" fill={iv}>39,7 T</text>
            <text x="350" y="194" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="16" fill={a2}>2,2 T</text>
            <rect x="70" y="196" width="180" height="7" fill="#C9C2B2" />
            <rect x="70" y="214" width="230" height="7" fill="#C9C2B2" />
            <rect x="70" y="232" width="130" height="7" fill="#C9C2B2" />
          </g>

          {/* prison cell */}
          <rect x="424" y="72" width="252" height="216" fill={dir.panel} stroke={a} strokeWidth="2" opacity={p2} />
          <image href={assetUrl(photo2)} x={424} y={72} width={252} height={216} preserveAspectRatio="xMidYMin slice" opacity={0.85 * p2} />
          <rect x={424} y={72} width={252} height={216} fill={dir.inkDeep} opacity={0.38 * p2} />
          <text x="482" y="208" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="76" fill={a}>15</text>
          {[452, 488, 524, 560, 596, 632].map((x) => (
            <rect key={x} x={x} y="72" width="11" height="216" fill={a} opacity={0.5 * p2} />
          ))}
          <text x="482" y="250" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="18" fill={iv}>TAHUN</text>
        </Shell>
      );
    }

    case "bab-4": {
      const lift = 14 * p2;
      const angle = interpolate(t, [12, 52], [-7, 11], clamp);
      return (
        <Shell title="PISAU KASASI" note="14 SEP 2023" dir={dir} w={w} h={h} at={at}>
          {/* big sack cut away */}
          <ellipse cx="172" cy="178" rx="104" ry="82" fill={dg} opacity={0.9 * p2} />
          <polygon points="146,104 198,104 188,78 156,78" fill={dg} opacity={p2} />
          <text x="172" y="194" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="42" fill={iv}>39,7 T</text>
          <g transform="rotate(-14 172 235)" opacity={p2}>
            <rect x="112" y="218" width="120" height="34" fill="rgba(10,13,18,0.55)" stroke={iv} strokeWidth="2" />
            <text x="172" y="242" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="19" fill={iv}>DIHAPUS</text>
          </g>
          <g transform={`translate(242 ${-lift})`} opacity={p2}>
            <line x1="-52" y1="196" x2="72" y2="196" stroke={a} strokeWidth="3" strokeDasharray="8 6" />
            <g stroke={a} strokeWidth="3" strokeLinecap="round">
              <line x1="54" y1="184" x2="84" y2="208" />
              <line x1="54" y1="208" x2="84" y2="184" />
              <circle cx="48" cy="188" r="7" fill="none" />
              <circle cx="48" cy="204" r="7" fill="none" />
            </g>
          </g>
          <g opacity={p2} transform={`translate(0 ${lift})`}>
            <path d="M250 224 L322 224 L308 258 L264 258 Z" fill={dg} opacity={0.55} />
          </g>

          {/* remaining small sack */}
          <ellipse cx="172" cy="312" rx="58" ry="30" fill={a2} opacity={p2} />
          <polygon points="156,288 188,288 182,270 162,270" fill={a2} opacity={p2} />
          <text x="172" y="322" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="22" fill={dir.ink}>2,23 T</text>

          {/* scale: 15 -> 16 */}
          <polygon points="500,282 552,282 526,228" fill={mt} opacity={p2} />
          <rect x="478" y="282" width="96" height="9" fill={mt} opacity={p2} />
          <g transform={`rotate(${angle} 526 210)`} opacity={p2}>
            <rect x="404" y="202" width="244" height="11" rx="5" fill={iv} opacity="0.92" />
            <line x1="430" y1="213" x2="414" y2="244" stroke={iv} strokeWidth="3" />
            <line x1="500" y1="213" x2="484" y2="244" stroke={iv} strokeWidth="3" />
            <path d="M404 244 H500 L486 262 H418 Z" fill={a} />
            <text x="452" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="20" fill={dir.ink}>15</text>
            <line x1="622" y1="213" x2="606" y2="244" stroke={iv} strokeWidth="3" />
            <line x1="690" y1="213" x2="674" y2="244" stroke={iv} strokeWidth="3" />
            <path d="M596 244 H700 L686 262 H610 Z" fill={dg} />
            <text x="648" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="20" fill={iv}>16</text>
          </g>
          <text x="526" y="322" textAnchor="middle" fontFamily={FONT.mono} fontSize="12.5" fill={mt}>4950 K/Pid.Sus/2023</text>
        </Shell>
      );
    }

    case "bab-5": {
      const lockLift = interpolate(t, [18, 46], [10, 0], clamp);
      return (
        <Shell title="PK DITOLAK" note="19 SEP 2024" dir={dir} w={w} h={h} at={at}>
          <g transform={`translate(0 ${lockLift})`} opacity={p2}>
            <path d="M150 178 V138 a58 58 0 0 1 116 0 V178" fill="none" stroke={a} strokeWidth="15" strokeLinecap="round" />
            <rect x="104" y="172" width="174" height="132" rx="16" fill="#101722" stroke={a} strokeWidth="4" />
            <circle cx="191" cy="228" r="17" fill={dg} />
            <rect x="183" y="240" width="16" height="30" fill={dg} />
            <text x="191" y="292" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={iv}>1277 PK</text>
          </g>
          <text x="424" y="176" fontFamily={FONT.mono} fontWeight="700" fontSize="64" fill={dg}>DITOLAK</text>
          <text x="428" y="214" fontFamily={FONT.mono} fontWeight="700" fontSize="20" fill={iv}>19 SEP 2024</text>
          <g opacity={p2}>
            <rect x="424" y="242" width="150" height="40" fill="rgba(217,180,74,0.14)" stroke={a} strokeWidth="2" />
            <text x="499" y="270" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="22" fill={a}>16 THN</text>
            <rect x="424" y="296" width="196" height="40" fill="rgba(72,185,167,0.12)" stroke={a2} strokeWidth="2" />
            <text x="522" y="324" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="22" fill={a2}>RP 2,23 T</text>
          </g>
        </Shell>
      );
    }

    case "vonis": {
      const h1 = 192 * p, h2 = 102 * p, h3 = Math.max(8, 12 * p2);
      return (
        <Shell title="PERJALANAN ANGKA" note="PUTUSAN" dir={dir} w={w} h={h} at={at}>
          <line x1="52" y1="284" x2="668" y2="284" stroke="rgba(244,240,232,0.3)" strokeWidth="1.5" />
          <rect x="96" y={284 - h1} width="100" height={h1} fill={dg} opacity="0.86" />
          <text x="146" y={284 - h1 - 12} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="27" fill={dg}>±78 T</text>
          <text x="146" y="310" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13.5" fill={iv}>DAKWAAN</text>

          <rect x="310" y={284 - h2} width="100" height={h2} fill={a} opacity="0.9" />
          <text x="360" y={284 - h2 - 12} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="27" fill={a}>±42 T</text>
          <text x="360" y="310" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13.5" fill={iv}>PN</text>

          <rect x="524" y={284 - h3} width="100" height={h3} fill={a2} />
          <text x="574" y={284 - h3 - 12} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="27" fill={a2}>2,23 T</text>
          <text x="574" y="310" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13.5" fill={a2}>MA · PK</text>
        </Shell>
      );
    }

    default: {
      return (
        <Shell title="HARGA SEBUAH HUTAN" note="SETELAH PUTUSAN" dir={dir} w={w} h={h} at={at}>
          <text x="112" y="92" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="30" fill={a2}>HUTAN</text>
          <text x="604" y="92" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="30" fill={a}>SAWIT</text>
          <line x1="250" y1="82" x2="382" y2="82" stroke={iv} strokeWidth="3" opacity="0.7" />
          <polygon points="402,82 380,70 380,94" fill={iv} opacity="0.7" />
          <line x1="34" y1="232" x2="686" y2="232" stroke="rgba(244,240,232,0.28)" strokeWidth="1.5" />
          {[78, 150, 222].map((x, i) => (
            <g key={x} opacity={p}>
              <rect x={x - 4} y="188" width="8" height="44" fill={a2} opacity="0.75" />
              <circle cx={x} cy="160" r="30" fill={a2} opacity={0.34 - i * 0.03} />
              <circle cx={x - 18} cy="176" r="20" fill={a2} opacity="0.28" />
              <circle cx={x + 18} cy="176" r="20" fill={a2} opacity="0.22" />
            </g>
          ))}
          {[468, 548, 628].map((x) => (
            <g key={x} opacity={p2}>
              <line x1={x} y1="232" x2={x} y2="150" stroke={a} strokeWidth="4" />
              {[-1, 1].map((s) => (
                <path key={s} d={`M ${x} 150 Q ${x + s * 30} 124 ${x + s * 42} 150`} fill="none" stroke={a} strokeWidth="4" strokeLinecap="round" />
              ))}
            </g>
          ))}
          <text x="360" y="308" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="30" fill={iv}>BERAPA HARGA ADIL?</text>
        </Shell>
      );
    }
  }
}

export const SvgAnimation = DutaPalmaSuryaDarmadiDiagram;
