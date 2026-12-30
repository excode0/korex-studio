import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { EXDiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/compact-discs.jpg";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const PHOTO = assetUrl(photo1);

function Disc({ cx, cy, r, a, a2, ink, panel }: { cx: number; cy: number; r: number; a: string; a2: string; ink: string; panel: string }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={panel} stroke={a2} strokeWidth="2.5" />
      {[0.86, 0.72, 0.58, 0.44, 0.3].map((s) => (
        <circle key={s} cx={cx} cy={cy} r={r * s} fill="none" stroke={a2} strokeWidth="1.2" opacity="0.4" />
      ))}
      <circle cx={cx} cy={cy} r={r * 0.14} fill={ink} stroke={a} strokeWidth="2.5" />
      <circle cx={cx} cy={cy} r={r * 0.05} fill={a} />
      <line x1={cx} y1={cy + r * 0.14} x2={cx + r * 0.95} y2={cy + r * 0.95} stroke={a} strokeWidth="1.8" strokeDasharray="4 5" opacity="0.8" />
    </g>
  );
}

/** Diagram EXCODE CD — spirale, pit/land, laser, CLV; palet charcoal + biru data + crimson. */
export function CaraKerjaCdDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const a = dir.accent, a2 = dir.accent2, dg = dir.danger, iv = dir.ivory, mt = dir.muted;
  const t = Math.max(0, frame - at);
  const p = interpolate(t, [0, 36], [0, 1], clamp);
  const p2 = interpolate(t, [16, 54], [0.2, 1], clamp);
  const spin = frame * 0.6;

  switch (chapter.id) {
    case "prolog": {
      const beam = 124 + 348 * ((frame * 0.012) % 1);
      return (
        <Shell title="CD // ONE SPIRAL" note="±5 KM JIKA DILURUSKAN" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="50" width="720" height="310" preserveAspectRatio="xMidYMid slice" opacity={0.22 * p2} />
          <rect x="0" y="50" width="720" height="310" fill={dir.inkDeep} opacity={0.5} />
          <g transform={`rotate(${spin} 190 200)`} opacity={p2}>
            <Disc cx={190} cy={200} r={112} a={a} a2={a2} ink={dir.inkDeep} panel={dir.panel} />
          </g>
          <path d="M330 200 C400 150 520 150 610 178 C650 200 620 240 540 250 C440 264 320 236 320 210" fill="none" stroke={a2} strokeWidth="2.5" opacity={p2} />
          <path d="M330 200 C400 150 520 150 610 178 C650 200 620 240 540 250 C440 264 320 236 320 210" fill="none" stroke={dg} strokeWidth="5" strokeDasharray="18 340" strokeDashoffset={-beam} />
          <text x="366" y="120" fontFamily={FONT.display} fontWeight="800" fontSize="26" fill={iv} opacity={p2}>SATU JALUR SPIRAL</text>
          <text x="366" y="150" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={a2} opacity={p2}>PANJANG ±5 KM</text>
          <text x="366" y="288" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={a} opacity={p2}>LASER MEMBACA DARI DALAM KE LUAR</text>
        </Shell>
      );
    }

    case "bab-1":
      return (
        <Shell title="PIT & LAND" note="SATU SPIRAL ±5 KM" dir={dir} w={w} h={h} at={at}>
          <line x1="40" y1="150" x2="680" y2="150" stroke={a2} strokeWidth="1.5" opacity={0.5 * p2} />
          {Array.from({ length: 20 }).map((_, i) => {
            const isPit = [2, 3, 7, 11, 12, 13, 17].includes(i);
            return (
              <rect key={i} x={56 + i * 31} y={isPit ? 168 : 150} width="22" height={isPit ? 44 : 18} fill={isPit ? a2 : dir.panel} stroke={isPit ? a2 : a} strokeWidth="1.5" opacity={p2} />
            );
          })}
          <text x="120" y="238" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={a2} opacity={p2}>PIT · CEKUNGAN</text>
          <line x1="120" y1="246" x2="120" y2="190" stroke={a2} strokeWidth="1.5" strokeDasharray="4 4" />
          <text x="360" y="238" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={a} opacity={p2}>LAND · DATARAN</text>
          <line x1="360" y1="246" x2="360" y2="168" stroke={a} strokeWidth="1.5" strokeDasharray="4 4" />
          <g opacity={p2}>
            <path d="M60 302 C210 268 510 268 660 302" fill="none" stroke={iv} strokeOpacity="0.4" strokeWidth="2" strokeDasharray="7 6" />
            <text x="360" y="330" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={iv}>POLA PANJANG-PENDEK = DATA</text>
          </g>
          <text x="360" y="102" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="25" fill={iv} opacity={p2}>SATU JALUR TANPA PUTUS</text>
        </Shell>
      );

    case "bab-2":
      return (
        <Shell title="LASER MEMBACA" note="INFRAMERAH · TITIK < 1 µm" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}>
            <rect x="60" y="128" width="108" height="70" fill={dir.panel} stroke={a} strokeWidth="2" />
            <text x="114" y="158" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={a}>LASER</text>
            <text x="114" y="180" textAnchor="middle" fontFamily={FONT.mono} fontSize="10" fill={mt}>INFRAMERAH</text>
            <line x1="168" y1="163" x2="380" y2="163" stroke={a} strokeWidth="3" />
            <polygon points="396,163 374,153 374,173" fill={a} />
            <ellipse cx="430" cy="163" rx="34" ry="8" fill={a2} opacity="0.5" />
            <text x="432" y="136" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" fill={a2}>TITIK LASER &lt; 1 µm</text>
            <path d="M430 163 L520 120" stroke={a2} strokeWidth="2" strokeDasharray="5 5" />
            <path d="M430 163 L520 206" stroke={iv} strokeWidth="2" strokeDasharray="5 5" />
            <rect x="530" y="102" width="140" height="48" fill={dir.panel} stroke={a2} strokeWidth="1.5" />
            <text x="600" y="122" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={a2}>PANTAULAN PIT</text>
            <text x="600" y="140" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>1 1 0 1 0</text>
            <rect x="530" y="176" width="140" height="48" fill={dir.panel} stroke={iv} strokeWidth="1.5" />
            <text x="600" y="196" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10" fill={mt}>PANTAULAN LAND</text>
            <text x="600" y="214" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>1 0 1 0 1</text>
          </g>
          <path d="M62 256 H228 L252 240 L276 256 H412 L438 238 L464 256 H656" fill="none" stroke={a2} strokeWidth="3" opacity={p2} />
          <text x="360" y="330" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" fill={iv} opacity={p2}>BEDA PANTULAN → DERETAN SATU DAN NOL</text>
        </Shell>
      );

    case "bab-3":
      return (
        <Shell title="CLV // CONSTANT LINEAR VELOCITY" note="500 → 200 RPM" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}>
            <g transform={`rotate(${spin * 1.8} 200 196)`}>
              <Disc cx={200} cy={196} r={108} a={a} a2={a2} ink={dir.inkDeep} panel={dir.panel} />
            </g>
            <text x="196" y="336" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={a}>TENGAH · ±500 RPM</text>
            <line x1="300" y1="196" x2="470" y2="196" stroke={iv} strokeOpacity="0.4" strokeWidth="2" strokeDasharray="6 5" />
            <line x1="200" y1="196" x2="300" y2="196" stroke={dg} strokeWidth="3" />
            <circle cx="300" cy="196" r="7" fill={dg} />
            <text x="348" y="184" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" fill={dg}>LASER BERGERAK KELUAR</text>
            <g transform={`rotate(${-spin * 0.7} 566 196)`}>
              <Disc cx={566} cy={196} r={108} a={a} a2={a2} ink={dir.inkDeep} panel={dir.panel} />
            </g>
            <text x="566" y="336" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={a2}>TEPI · ±200 RPM</text>
          </g>
          <text x="360" y="84" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={iv} opacity={p2}>LAJU DATA TETAP KONSTAN</text>
        </Shell>
      );

    case "bab-4":
      return (
        <Shell title="POLA = DATA" note="CAHAYA → SUARA" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}>
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <rect key={i} x={110 + i * 28} y={112} width="14" height={i % 2 === 0 ? 30 : 18} fill={a2} />
            ))}
            <text x="222" y="170" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={a2}>PIT = TULISAN</text>
            <line x1="360" y1="124" x2="360" y2="212" stroke={a} strokeWidth="3" />
            <polygon points="360,226 348,204 372,204" fill={a} />
            <path d="M440 90 C420 130 460 150 440 200 C424 236 456 252 440 300" fill="none" stroke={a} strokeWidth="4" />
            <text x="496" y="132" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={a}>CAHAYA</text>
            <path d="M580 160 H640 V186 H610 V210 H646 V236 H586" fill="none" stroke={dg} strokeWidth="3" />
            <text x="614" y="270" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={dg}>SINYAL LISTRIK</text>
            <text x="360" y="80" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={iv}>PIT BUKAN RUSAK · PIT ADALAH DATANYA</text>
          </g>
          <text x="360" y="334" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt} opacity={p2}>MUSIK · FOTO · PROGRAM → POLA CEKUNGAN YANG SAMA</text>
        </Shell>
      );

    case "vonis":
      return (
        <Shell title="CAHAYA = DATA" note="OUTPUT CD" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}>
            {["POLA", "CAHAYA", "DATA"].map((s, i) => (
              <g key={s}>
                <rect x={110 + i * 190} y="132" width="140" height="96" fill={dir.panel} stroke={i === 1 ? a : a2} strokeWidth="2" />
                <text x={180 + i * 190} y="188" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="24" fill={i === 1 ? a : a2}>{s}</text>
              </g>
            ))}
            <line x1="252" y1="180" x2="292" y2="180" stroke={a2} strokeWidth="2.5" />
            <polygon points="302,180 286,172 286,188" fill={a2} />
            <line x1="442" y1="180" x2="482" y2="180" stroke={a2} strokeWidth="2.5" />
            <polygon points="492,180 476,172 476,188" fill={a2} />
          </g>
          <text x="360" y="292" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12.5" fill={iv} opacity={p2}>LASER MERASAKAN PERMUKAAN · BUKAN MELIHAT GAMBAR</text>
        </Shell>
      );

    default:
      return (
        <Shell title="PLASTIK → CLOUD" note="1982 – KINI" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}>
            <g transform={`rotate(${spin * 0.5} 170 204)`}>
              <Disc cx={170} cy={204} r={96} a={a} a2={a2} ink={dir.inkDeep} panel={dir.panel} />
            </g>
            <line x1="292" y1="204" x2="392" y2="204" stroke={a2} strokeWidth="3" strokeDasharray="8 6" />
            <polygon points="414,204 390,192 390,216" fill={a2} />
            <path d="M476 232 C476 196 512 180 548 196 C584 178 628 200 620 232 Z" fill={dir.panel} stroke={iv} strokeWidth="2.5" />
            <text x="548" y="266" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={iv}>CLOUD</text>
            <text x="170" y="334" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={a}>CEKUNGAN PERMANEN</text>
            <text x="548" y="334" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={a2}>DATA TETAP POLA</text>
          </g>
          <text x="360" y="86" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={iv} opacity={p2}>BENTUK NYA BERUBAH · PRINSIPNYA SAMA</text>
        </Shell>
      );
  }
}

export const SvgAnimation = CaraKerjaCdDiagram;
