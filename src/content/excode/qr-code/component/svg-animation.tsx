import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { EXDiagramShell as Shell } from "../../ui";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

function Finder({ x, y, s, stroke, fill }: { x: number; y: number; s: number; stroke: string; fill: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-s} y={-s} width={s * 2} height={s * 2} fill={fill} stroke={stroke} strokeWidth="3.5" />
      <rect x={-s * 0.58} y={-s * 0.58} width={s * 1.16} height={s * 1.16} fill={fill} stroke={stroke} strokeWidth="2.5" />
      <rect x={-s * 0.3} y={-s * 0.3} width={s * 0.6} height={s * 0.6} fill={stroke} />
    </g>
  );
}

const MODULES = [
  [0, 0], [1, 0], [2, 1], [3, 0], [0, 2], [2, 2], [3, 3], [1, 4], [4, 1], [4, 4],
  [0, 5], [2, 5], [5, 0], [5, 2], [5, 5], [3, 5], [4, 3], [1, 2], [2, 4], [5, 4],
] as const;

/** Diagram EXCODE QR Code — bingkai teknis, biru data, merah identitas. */
export function QrCodeDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const a = dir.accent, a2 = dir.accent2, dg = dir.danger, iv = dir.ivory, mt = dir.muted;
  const t = Math.max(0, frame - at);
  const p = interpolate(t, [0, 36], [0, 1], clamp);
  const p2 = interpolate(t, [16, 52], [0.2, 1], clamp);
  const rot = interpolate(t, [10, 70], [-16, 12], clamp);

  switch (chapter.id) {
    case "prolog": {
      const scan = 150 + 420 * ((frame * 0.012) % 1);
      return (
        <Shell title="QR_SCAN // FINDER" note="3 KOTAK SUDUT" dir={dir} w={w} h={h} at={at}>
          <rect x="150" y="86" width="420" height="238" fill={dir.panel} stroke={a2} strokeWidth="2" opacity={p2} />
          <Finder x={208} y={144} s={34} stroke={a} fill={dir.inkDeep} />
          <Finder x={512} y={144} s={34} stroke={a} fill={dir.inkDeep} />
          <Finder x={208} y={264} s={34} stroke={a} fill={dir.inkDeep} />
          {MODULES.map(([cx, cy], i) => (
            <rect key={i} x={276 + cx * 36} y={150 + cy * 30} width="20" height="16" fill={i % 3 === 0 ? a2 : iv} opacity={p2 * (p > i * 0.03 ? 0.85 : 0.18)} />
          ))}
          <line x1={scan} y1="88" x2={scan} y2="322" stroke={dg} strokeWidth="3" opacity={0.85 * p} />
          <rect x="150" y="86" width="420" height="238" fill="none" stroke={a2} strokeWidth="2.5" strokeDasharray="9 7" opacity={0.6 * p2} />
          <text x="360" y="340" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={a2}>KAMERA MENCARI TIGA TITIK INI LEBIH DULU</text>
        </Shell>
      );
    }

    case "bab-1": {
      const scanX = 120 + 480 * ((frame * 0.008) % 1);
      return (
        <Shell title="BARCODE VS QR" note="1994 · DENSO WAVE" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}>
            <text x="188" y="86" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt}>1D · BARCODE</text>
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <rect key={i} x={96 + i * 22} y="140" width={i % 3 === 0 ? 12 : 7} height="104" fill={iv} opacity="0.9" />
            ))}
            <text x="188" y="274" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>SEDIKIT ANGKA</text>
          </g>
          <line x1="292" y1="192" x2="376" y2="192" stroke={a} strokeWidth="4" />
          <polygon points="396,192 372,180 372,204" fill={a} />
          <g opacity={p2}>
            <text x="536" y="86" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={a2}>2D · QR CODE</text>
            <rect x="452" y="108" width="180" height="158" fill={dir.panel} stroke={a2} strokeWidth="3" />
            <Finder x={492} y={148} s={21} stroke={a2} fill={dir.inkDeep} />
            <Finder x={588} y={148} s={21} stroke={a2} fill={dir.inkDeep} />
            <Finder x={492} y={220} s={21} stroke={a2} fill={dir.inkDeep} />
            {MODULES.slice(0, 12).map(([cx, cy], i) => (
              <rect key={i} x={536 + (cx % 3) * 22} y={182 + (cy % 3) * 20} width="14" height="13" fill={iv} opacity={p > i * 0.05 ? 0.9 : 0.15} />
            ))}
            <text x="542" y="292" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={a2}>DATA JAUH LEBIH BANYAK</text>
          </g>
          <line x1={scanX} y1="112" x2={scanX} y2="284" stroke={dg} strokeWidth="2.5" opacity={0.5 * p} />
          <text x="360" y="336" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>PELACAK SUKU CADANG MOBIL → KODE UNIVERSAL</text>
        </Shell>
      );
    }

    case "bab-2":
      return (
        <Shell title="FINDER PATTERN" note="3 TITIK · POSISI + ORIENTASI" dir={dir} w={w} h={h} at={at}>
          <rect x="176" y="84" width="368" height="226" fill={dir.panel} stroke={iv} strokeWidth="2.5" opacity={p2} />
          <Finder x={232} y={136} s={32} stroke={a} fill={dir.inkDeep} />
          <Finder x={488} y={136} s={32} stroke={a} fill={dir.inkDeep} />
          <Finder x={232} y={260} s={32} stroke={a} fill={dir.inkDeep} />
          {MODULES.map(([cx, cy], i) => (
            <rect key={i} x={286 + cx * 32} y={140 + cy * 26} width="18" height="15" fill={a2} opacity={p > i * 0.03 ? 0.75 : 0.12} />
          ))}
          {[{ x: 232, y: 136, n: "1" }, { x: 488, y: 136, n: "2" }, { x: 232, y: 260, n: "3" }].map((f) => (
            <g key={f.n} opacity={p2}>
              <circle cx={f.x} cy={f.y} r="50" fill="none" stroke={a2} strokeWidth="2" strokeDasharray="5 5" />
              <rect x={f.x + 54} y={f.y - 32} width="24" height="24" fill={a} />
              <text x={f.x + 66} y={f.y - 15} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>{f.n}</text>
            </g>
          ))}
          <text x="360" y="334" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={a2}>TIGA TITIK MENENTUKAN SUDUT &amp; ARAH KODE</text>
        </Shell>
      );

    case "bab-3":
      return (
        <Shell title="ERROR CORRECTION" note="TAHAN HINGGA ±30% RUSAK" dir={dir} w={w} h={h} at={at}>
          <rect x="120" y="82" width="250" height="216" fill={dir.panel} stroke={iv} strokeWidth="2.5" opacity={p2} />
          <Finder x={168} y={130} s={26} stroke={a} fill={dir.inkDeep} />
          <Finder x={322} y={130} s={26} stroke={a} fill={dir.inkDeep} />
          <Finder x={168} y={248} s={26} stroke={a} fill={dir.inkDeep} />
          {MODULES.map(([cx, cy], i) => (
            <rect key={i} x={214 + (cx % 4) * 34} y={152 + (cy % 4) * 28} width="20" height="16" fill={a2} opacity={p > i * 0.03 ? 0.78 : 0.12} />
          ))}
          <g opacity={p2}>
            <polygon points="330,210 386,196 402,262 344,296 310,268" fill={dir.inkDeep} stroke={dg} strokeWidth="2.5" />
            <text x="356" y="258" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={dg}>RUSAK</text>
          </g>
          <g opacity={p2}>
            <rect x="432" y="150" width="104" height="104" fill="none" stroke={a2} strokeWidth="3" />
            <path d="M456 202 L476 224 L520 172" fill="none" stroke={a2} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            <text x="596" y="186" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="38" fill={a2}>±30%</text>
            <text x="596" y="212" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={iv}>MASIH TERBACA</text>
          </g>
          <text x="360" y="338" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>LEVEL KOREKSI TERTINGGI · LOGO DI TENGAH TETAP AMAN</text>
        </Shell>
      );

    case "bab-4":
      return (
        <Shell title="DARI SUDUT MANA PUN" note="MIRING · TERBALIK · TERPUTAR" dir={dir} w={w} h={h} at={at}>
          <g transform={`rotate(${rot} 360 198)`} opacity={p2}>
            <rect x="250" y="92" width="220" height="212" fill={dir.panel} stroke={iv} strokeWidth="2.5" />
            <Finder x={296} y={138} s={27} stroke={a2} fill={dir.inkDeep} />
            <Finder x={424} y={138} s={27} stroke={a2} fill={dir.inkDeep} />
            <Finder x={296} y={260} s={27} stroke={a2} fill={dir.inkDeep} />
            {MODULES.slice(0, 10).map(([cx, cy], i) => (
              <rect key={i} x={340 + (cx % 3) * 28} y={172 + (cy % 3) * 28} width="17" height="17" fill={i % 4 === 0 ? a : iv} opacity={0.85} />
            ))}
          </g>
          <g opacity={p2}>
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M360 ${86 + i * 10} A ${112 - i * 8} ${78 - i * 6} 0 0 1 ${444 - i * 6} 198`} fill="none" stroke={a} strokeWidth="2" strokeDasharray="6 5" />
            ))}
            <text x="122" y="204" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={a2}>MIRING</text>
            <text x="604" y="204" textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={a2}>TERBALIK</text>
          </g>
          <text x="360" y="340" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={iv}>FINDER PATTERN MEMBERI TIGA TITIK REFERENSI</text>
        </Shell>
      );

    case "vonis":
      return (
        <Shell title="FINDER + CORRECTION" note="DUA KUNCI QR" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}>
            <rect x="70" y="92" width="260" height="222" fill={dir.panel} stroke={a} strokeWidth="2" />
            <Finder x={126} y={148} s={30} stroke={a} fill={dir.inkDeep} />
            <Finder x={276} y={148} s={30} stroke={a} fill={dir.inkDeep} />
            <Finder x={126} y={258} s={30} stroke={a} fill={dir.inkDeep} />
            <text x="200" y="300" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={a}>1 · MENEMUKAN KODE</text>
            <rect x="390" y="92" width="260" height="222" fill={dir.panel} stroke={a2} strokeWidth="2" />
            <rect x="430" y="132" width="180" height="132" fill="none" stroke={iv} strokeOpacity="0.4" strokeWidth="2" strokeDasharray="6 5" />
            <path d="M462 200 L492 230 L556 158" fill="none" stroke={a2} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            <text x="520" y="300" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={a2}>2 · MENJAGA ISINYA</text>
          </g>
          <text x="360" y="66" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={iv}>POSISI DITEMUKAN → DATA DIPULIHKAN</text>
        </Shell>
      );

    default:
      return (
        <Shell title="KERTAS → PONSEL" note="1994 – KINI" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}>
            <rect x="150" y="128" width="128" height="152" fill={dir.panel} stroke={mt} strokeWidth="2" />
            <rect x="176" y="150" width="76" height="76" fill="none" stroke={mt} strokeWidth="2" />
            <Finder x={198} y={172} s={13} stroke={mt} fill={dir.inkDeep} />
            <text x="214" y="304" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={mt}>KERTAS</text>
            <line x1="292" y1="204" x2="378" y2="204" stroke={a2} strokeWidth="3" />
            <polygon points="398,204 376,192 376,216" fill={a2} />
            <rect x="426" y="80" width="146" height="244" rx="18" fill={dir.panel} stroke={iv} strokeWidth="3" />
            <rect x="446" y="122" width="106" height="106" fill={dir.inkDeep} stroke={a2} strokeWidth="2" />
            <Finder x={472} y={150} s={15} stroke={a} fill={dir.inkDeep} />
            <Finder x={526} y={150} s={15} stroke={a} fill={dir.inkDeep} />
            <Finder x={472} y={204} s={15} stroke={a} fill={dir.inkDeep} />
            <line x1="446" y1={130 + 90 * ((frame * 0.012) % 1)} x2="552" y2={130 + 90 * ((frame * 0.012) % 1)} stroke={dg} strokeWidth="2.5" opacity={0.8} />
            <circle cx="499" cy="292" r="8" fill="none" stroke={iv} strokeWidth="2" />
            <text x="499" y="346" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={a2}>PONSEL</text>
          </g>
          <text x="360" y="66" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={iv}>BAYAR · MENU · TIKET · TAUTAN</text>
        </Shell>
      );
  }
}

export const SvgAnimation = QrCodeDiagram;
