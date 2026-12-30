import React from "react";
import { TOKENS } from "../tokens";

/**
 * FIGURE — manusia gaya ilustrasi datar modern (terinspirasi OpenPeeps: bentuk
 * membulat, isi warna flat tanpa outline hitam, fitur wajah minimal).
 *
 * Kontrak (lihat shared.ts):
 *   x, y        titik jangkar = telapak kaki (0,0 lokal), satuan koordinat adegan
 *   scale/s     skala seragam (default 1 → tinggi ±470 unit)
 *   rotate/flip/opacity/shadow seperti sebelumnya
 *   variant     "man" | "woman" | "officer" | "civilian" — menentukan pakaian dasar
 *   pose        "idle" | "point" | "up" | "sit" | "aim" | "guard"
 *   skin/hair/top/pants/shoes — override warna per tokoh (kulit, rambut, atasan, celana, sepatu)
 *   color/accent — warna detail (kancing, badge, dasi). `fill` lama dihormati sebagai warna atasan.
 *   expression  "neutral" | "shout" | "angry" | "sad"
 *   bob/walk/armReach/headTurn seperti sebelumnya.
 *
 * Titik tangan lokal TIDAK berubah dari generasi sebelumnya (bahu ±52,-330;
 * ujung tangan per pose di armPoints) agar matematika properti (pistol dsb.) tetap sah.
 */
export type FigurePose = "idle" | "point" | "up" | "sit" | "aim" | "guard";
export type FigureVariant = "man" | "woman" | "officer" | "civilian";
export type FigureExpression = "neutral" | "shout" | "angry" | "sad";

export interface FigureProps {
  x: number;
  y: number;
  scale?: number;
  s?: number;
  rotate?: number;
  flip?: boolean;
  opacity?: number;
  color?: string;
  accent?: string;
  fill?: string;
  skin?: string;
  hair?: string;
  top?: string;
  pants?: string;
  shoes?: string;
  variant?: FigureVariant;
  pose?: FigurePose;
  expression?: FigureExpression;
  bob?: number;
  walk?: number;
  armReach?: number;
  headTurn?: number;
  shadow?: boolean;
}

type Pt = [number, number];
const C = TOKENS.color;

const DEFAULTS: Record<FigureVariant, { skin: string; hair: string; top: string; pants: string; shoes: string }> = {
  officer: { skin: "#D9A066", hair: "#191410", top: "#26395F", pants: "#1B2947", shoes: "#11141B" },
  man: { skin: "#C68850", hair: "#1C1510", top: "#4A5E76", pants: "#26313F", shoes: "#14171E" },
  civilian: { skin: "#B87A4E", hair: "#17120E", top: "#71839A", pants: "#2E3A4C", shoes: "#171B22" },
  woman: { skin: "#F1C27D", hair: "#2A1D16", top: "#8E4459", pants: "#8E4459", shoes: "#2B1B21" },
};

function armPoints(pose: FigurePose, reach: number): { right: Pt[]; left: Pt[] } {
  switch (pose) {
    case "point":
      return {
        right: [[52, -330], [112, -324], [156 + 42 * reach, -334 - 8 * reach]],
        left: [[-52, -330], [-66, -262], [-54, -198]],
      };
    case "up":
      return {
        right: [[52, -330], [96, -392], [104 + 6 * reach, -454 - 10 * reach]],
        left: [[-52, -330], [-96, -392], [-104 - 6 * reach, -454 - 10 * reach]],
      };
    case "aim":
      return {
        right: [[52, -330], [108, -328], [152 + 18 * reach, -332]],
        left: [[-52, -330], [8, -306], [114 + 14 * reach, -322]],
      };
    case "guard":
      return {
        right: [[52, -330], [42, -270], [30, -230]],
        left: [[-52, -330], [-42, -270], [-30, -230]],
      };
    case "sit":
      return {
        right: [[52, -330], [74, -268], [92, -214]],
        left: [[-52, -330], [-74, -268], [-92, -214]],
      };
    default:
      return {
        right: [[52, -330], [64, -264], [56, -200]],
        left: [[-52, -330], [-64, -264], [-56, -200]],
      };
  }
}

/** Lengan: garis tebal membulat warna pakaian + tangan kulit di ujung. */
function Arm({ points, sleeve, skin, shade = false }: { points: Pt[]; sleeve: string; skin: string; shade?: boolean }) {
  const d = points.map((p, i) => `${i ? "L" : "M"}${p[0]} ${p[1]}`).join(" ");
  const end = points[2];
  return (
    <g>
      <path d={d} fill="none" stroke={sleeve} strokeWidth={36} strokeLinecap="round" strokeLinejoin="round" />
      {shade && <path d={d} fill="none" stroke="#000" strokeWidth={36} strokeLinecap="round" strokeLinejoin="round" opacity={0.18} />}
      {/* tangan */}
      <circle cx={end[0]} cy={end[1]} r={17} fill={skin} />
      <circle cx={end[0] + 10} cy={end[1] + 6} r={9} fill={skin} />
      {shade && <circle cx={end[0]} cy={end[1]} r={17} fill="#000" opacity={0.12} />}
    </g>
  );
}

export function Figure({
  x, y, scale, s, rotate = 0, flip = false, opacity = 1,
  color, accent, fill, skin: skinProp, hair: hairProp, top: topProp, pants: pantsProp, shoes: shoesProp,
  variant = "man", pose = "idle", expression = "neutral",
  bob = 0, walk = 0, armReach = 0, headTurn = 0, shadow = true,
}: FigureProps) {
  const sc = scale ?? s ?? 1;
  const dft = DEFAULTS[variant];
  const skin = skinProp ?? dft.skin;
  const hair = hairProp ?? dft.hair;
  const top = topProp ?? (fill && fill !== C.ink ? fill : dft.top);
  const pants = pantsProp ?? dft.pants;
  const shoes = shoesProp ?? dft.shoes;
  const acc = accent ?? color ?? C.gold;
  const seated = pose === "sit";
  const drop = seated ? 72 : 0;
  const phase = ((walk % 1) + 1) % 1;
  const swing = walk ? Math.sin(phase * Math.PI * 2) : 0;
  const legSwing = swing * 16;
  const armSwing = -swing * 10;
  const arms = armPoints(pose, armReach);
  const headX = headTurn * 7;
  const isWoman = variant === "woman";
  const isOfficer = variant === "officer";

  const torsoPath = isWoman
    ? "M-52 -338 Q-58 -300 -44 -240 L-58 -168 Q0 -152 58 -168 L44 -240 Q58 -300 52 -338 Q26 -352 0 -352 Q-26 -352 -52 -338 Z"
    : "M-58 -340 Q-64 -300 -50 -238 L-46 -196 Q0 -186 46 -196 L50 -238 Q64 -300 58 -340 Q28 -354 0 -354 Q-28 -354 -58 -340 Z";

  const shoe = (cx: number, w = 58) => (
    <rect x={cx - w / 2} y={-26} width={w} height={26} rx={12} fill={shoes} />
  );

  const standingLegs = (
    <>
      <g transform={`rotate(${-legSwing} -26 -198)`}>
        <path d="M-48 -202 L-6 -202 L-12 -34 L-38 -34 Z" fill={pants} />
        <path d="M-48 -202 L-6 -202 L-12 -34 L-38 -34 Z" fill="#000" opacity={0.22} />
        <g transform="translate(-22 0)">{shoe(0, 54)}</g>
      </g>
      <g transform={`rotate(${legSwing} 26 -198)`}>
        <path d="M6 -202 L50 -202 L44 -34 L14 -34 Z" fill={pants} />
        <g transform="translate(30 0)">{shoe(0, 58)}</g>
      </g>
    </>
  );

  const sittingLegs = (
    <>
      {/* kaki jauh (lebih gelap) */}
      <g opacity={0.82}>
        <rect x={-26} y={-152} width={96} height={44} rx={20} fill={pants} />
        <rect x={44} y={-116} width={34} height={84} rx={14} fill={pants} />
        <rect x={36} y={-30} width={60} height={26} rx={12} fill={shoes} />
      </g>
      <rect x={-8} y={-158} width={108} height={48} rx={22} fill={pants} />
      <rect x={66} y={-120} width={36} height={90} rx={15} fill={pants} />
      <rect x={58} y={-28} width={64} height={27} rx={12} fill={shoes} />
    </>
  );

  const brows = expression === "angry"
    ? "M-24 -424 L-6 -417 M6 -417 L24 -424"
    : expression === "sad"
      ? "M-24 -417 L-6 -425 M24 -417 L6 -425"
      : "M-24 -422 Q-15 -427 -6 -422 M6 -422 Q15 -427 24 -422";

  return (
    <g transform={`translate(${x} ${y + bob}) rotate(${rotate}) scale(${flip ? -sc : sc} ${sc})`} opacity={opacity}>
      {shadow && <ellipse cx={6} cy={4} rx={88} ry={12} fill="#000" opacity={0.4} />}

      {isWoman && !seated && (
        <path d="M-46 -452 Q-56 -360 -50 -300 L-30 -296 L-34 -430 Z M46 -452 Q56 -360 50 -300 L30 -296 L34 -430 Z" fill={hair} opacity={0.96} />
      )}

      {seated ? sittingLegs : standingLegs}

      <g transform={`translate(0 ${drop})`}>
        {/* lengan jauh di belakang torso */}
        {(pose === "guard" || pose === "aim" || pose === "sit") && (
          <g transform={`rotate(${pose === "aim" ? 0 : armSwing} -52 -330)`}>
            <Arm points={arms.left} sleeve={top} skin={skin} shade />
          </g>
        )}

        {/* torso */}
        <path d={torsoPath} fill={top} />

        {/* detail pakaian */}
        {isOfficer ? (
          <>
            <path d="M-7 -350 L7 -350 L9 -302 L0 -290 L-9 -302 Z" fill="#12151D" />
            <rect x={-9} y={-322} width={18} height={6} rx={3} fill={acc} />
            <rect x={-58} y={-346} width={26} height={12} rx={5} fill={acc} transform="rotate(8 -45 -340)" />
            <rect x={32} y={-346} width={26} height={12} rx={5} fill={acc} transform="rotate(-8 45 -340)" />
            <rect x={22} y={-318} width={16} height={12} rx={2} fill={acc} />
            {[-272, -248, -226].map((cy) => (
              <circle key={cy} cx={0} cy={cy} r={3.4} fill={acc} opacity={0.9} />
            ))}
          </>
        ) : isWoman ? (
          <>
            <path d="M-16 -348 Q0 -330 16 -348" fill="none" stroke={acc} strokeWidth={4} strokeLinecap="round" />
            <path d="M-44 -240 L44 -240" stroke="#000" strokeWidth={3} opacity={0.25} />
          </>
        ) : (
          <>
            <path d="M-18 -350 Q0 -336 18 -350 L14 -330 Q0 -322 -14 -330 Z" fill="#000" opacity={0.22} />
            <rect x={24} y={-300} width={18} height={14} rx={3} fill="none" stroke="#000" strokeWidth={2.6} opacity={0.4} />
          </>
        )}
        {/* sabuk */}
        {!isWoman && (
          <>
            <rect x={-47} y={-208} width={94} height={13} rx={6} fill="#14171E" />
            <rect x={-9} y={-207} width={18} height={11} rx={3} fill={acc} />
          </>
        )}

        {/* lengan depan */}
        {pose !== "guard" && pose !== "aim" && pose !== "sit" && (
          <g transform={`rotate(${armSwing} -52 -330)`}>
            <Arm points={arms.left} sleeve={top} skin={skin} shade />
          </g>
        )}
        <g transform={`rotate(${-armSwing} 52 -330)`}>
          <Arm points={arms.right} sleeve={top} skin={skin} />
        </g>

        {/* leher */}
        <rect x={-13} y={-376} width={26} height={30} rx={10} fill={skin} />
        <rect x={-13} y={-376} width={26} height={12} rx={6} fill="#000" opacity={0.14} />

        {/* kepala */}
        <g transform={`translate(${headX * 0.4} 0)`}>
          <ellipse cx={-39} cy={-404} rx={9} ry={13} fill={skin} />
          <ellipse cx={39} cy={-404} rx={9} ry={13} fill={skin} />
          <path
            d="M-38 -408 Q-38 -452 0 -454 Q38 -452 38 -408 Q38 -378 20 -366 Q0 -356 -20 -366 Q-38 -378 -38 -408 Z"
            fill={skin}
          />
          {/* rambut / topi */}
          {isOfficer ? (
            <>
              <path d="M-40 -430 Q-38 -456 0 -458 Q38 -456 40 -430 L40 -422 L-40 -422 Z" fill={hair} />
              <path d="M-42 -442 Q-42 -462 0 -464 Q42 -462 42 -442 L42 -436 L-42 -436 Z" fill="#16233D" />
              <path d="M-44 -436 L46 -436 L56 -426 Q0 -420 -38 -426 Z" fill="#0E1726" />
              <circle cx={0} cy={-443} r={6} fill={acc} />
            </>
          ) : isWoman ? (
            <>
              <path d="M-42 -414 Q-44 -458 0 -460 Q44 -458 42 -414 Q30 -438 0 -440 Q-30 -438 -42 -414 Z" fill={hair} />
              <path d="M-44 -420 L-40 -352 L-22 -350 L-26 -424 Z M44 -420 L40 -352 L22 -350 L26 -424 Z" fill={hair} />
            </>
          ) : (
            <path d="M-40 -418 Q-42 -454 0 -456 Q42 -454 40 -418 Q26 -440 0 -441 Q-26 -440 -40 -418 Z" fill={hair} />
          )}
          {/* wajah */}
          <g transform={`translate(${headX} 0)`}>
            <path d={brows} fill="none" stroke="#241A12" strokeWidth={3.4} strokeLinecap="round" />
            <circle cx={-15} cy={-409} r={3.6} fill="#241A12" />
            <circle cx={15} cy={-409} r={3.6} fill="#241A12" />
            <path d="M2 -401 Q7 -393 1 -389" fill="none" stroke="#241A12" strokeWidth={2.8} strokeLinecap="round" opacity={0.75} />
            {expression === "shout" ? (
              <ellipse cx={2} cy={-380} rx={8} ry={10} fill="#4A221A" />
            ) : expression === "angry" ? (
              <path d="M-9 -379 L11 -379" stroke="#241A12" strokeWidth={3.4} strokeLinecap="round" />
            ) : expression === "sad" ? (
              <path d="M-9 -376 Q1 -383 11 -376" fill="none" stroke="#241A12" strokeWidth={3.2} strokeLinecap="round" />
            ) : (
              <path d="M-8 -380 Q1 -374 10 -380" fill="none" stroke="#241A12" strokeWidth={3.2} strokeLinecap="round" />
            )}
          </g>
        </g>
      </g>
    </g>
  );
}

export default Figure;
