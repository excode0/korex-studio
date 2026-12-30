import React from "react";
import { TOKENS } from "../tokens";

/**
 * ROOM-INTERIOR — ruang tamu rumah dinas, digambar relatif terhadap `floorY`
 * (lantai tempat kaki figur berdiri) agar padat di band aksi y ≈ floorY-1000..floorY.
 * Termasuk: dinding panel, jendela berkorden, sofa, lukisan, lampu berdiri
 * menyala, tangga kanan, meja kopi rendah, dan karpet.
 */
export interface RoomInteriorProps {
  x?: number;
  y?: number;
  scale?: number;
  opacity?: number;
  floorY?: number;
  lampOn?: number;
  flips?: boolean;
  artFrame?: boolean;
}

export function RoomInterior({
  x = 0, y = 0, scale = 1, opacity = 1, floorY = 1660, lampOn = 1, flips = false, artFrame = true,
}: RoomInteriorProps) {
  const C = TOKENS.color;
  const fy = floorY;
  return (
    <g transform={`translate(${x} ${y}) scale(${flips ? -scale : scale} ${scale})`} opacity={opacity}>
      <rect x={0} y={0} width={1080} height={1920} fill={C.inkStage} />
      {/* panel dinding vertikal samar */}
      {[150, 420, 690, 950].map((px) => (
        <rect key={px} x={px} y={0} width={10} height={fy - 240} fill={C.line} opacity={0.35} />
      ))}
      {/* wainscot dua nada + lis lantai */}
      <rect x={0} y={fy - 560} width={1080} height={322} fill="#131C29" opacity={0.85} />
      {[80, 260, 440, 620, 800, 980].map((px) => (
        <rect key={px} x={px} y={fy - 548} width={12} height={300} fill={C.lineSoft} opacity={0.55} />
      ))}
      <rect x={0} y={fy - 248} width={1080} height={10} fill={C.line} />
      <rect x={0} y={fy - 238} width={1080} height={238} fill="#0A0F16" />
      <rect x={0} y={fy - 1180} width={1080} height={26} fill={C.lineSoft} opacity={0.5} />
      <rect x={0} y={fy} width={1080} height={1920 - fy} fill={C.ink} />
      {[180, 420, 660, 900].map((px) => (
        <line key={px} x1={px} y1={fy + 8} x2={px - 40} y2={1920} stroke={C.lineSoft} strokeWidth={3} opacity={0.5} />
      ))}
      {/* karpet */}
      <path d={`M110 ${fy + 66} L970 ${fy + 66} L1030 ${1920} L50 ${1920} Z`} fill={C.panel} opacity={0.85} />
      <path d={`M150 ${fy + 82} L930 ${fy + 82} L975 ${1920} L105 ${1920} Z`} fill="none" stroke={C.crimsonDeep} strokeWidth={6} opacity={0.7} />

      {/* jendela berkorden kiri atas */}
      <g>
        <rect x={56} y={fy - 1140} width={250} height={560} rx={10} fill={C.panel} stroke={C.line} strokeWidth={6} />
        <rect x={76} y={fy - 1120} width={210} height={520} fill={C.slateDeep} />
        <circle cx={246} cy={fy - 1040} r={30} fill={C.ivory} opacity={0.8} />
        <circle cx={260} cy={fy - 1052} r={25} fill={C.slateDeep} />
        {[120, 220, 260].map((sx, i) => (
          <circle key={sx} cx={sx} cy={fy - 1080 + (i % 2) * 90} r={4} fill={C.ivory} opacity={0.7} />
        ))}
        <path d={`M76 ${fy - 1120} L286 ${fy - 1120} L286 ${fy - 880} L76 ${fy - 960} Z`} fill={C.ice} opacity={0.14} />
        <rect x={141} y={fy - 1120} width={9} height={520} fill={C.line} />
        <rect x={211} y={fy - 1120} width={9} height={520} fill={C.line} />
        <rect x={76} y={fy - 990} width={210} height={9} fill={C.line} />
        <rect x={76} y={fy - 860} width={210} height={9} fill={C.line} />
        <path d={`M40 ${fy - 1180} Q90 ${fy - 1140} 130 ${fy - 1180} L128 ${fy - 560} L58 ${fy - 560} Z`} fill={C.crimsonInk} />
        <path d={`M322 ${fy - 1180} Q274 ${fy - 1140} 234 ${fy - 1180} L236 ${fy - 560} L304 ${fy - 560} Z`} fill={C.crimsonInk} />
      </g>

      {/* lukisan di dinding */}
      {artFrame && (
        <g>
          <rect x={400} y={fy - 1060} width={300} height={215} rx={8} fill={C.ink} stroke={C.gold} strokeWidth={7} />
          <rect x={416} y={fy - 1044} width={268} height={183} fill={C.ivory} opacity={0.16} />
          <path d={`M420 ${fy - 865} L500 ${fy - 985} L560 ${fy - 905} L625 ${fy - 1005} L680 ${fy - 865} Z`} fill={C.surface} />
          <path d={`M420 ${fy - 865} Q500 ${fy - 925} 560 ${fy - 900} Q620 ${fy - 935} 680 ${fy - 870} L680 ${fy - 865} Z`} fill={C.slateDeep} opacity={0.8} />
          <circle cx={620} cy={fy - 985} r={20} fill={C.ivory} opacity={0.75} />
          <path d={`M420 ${fy - 865} L680 ${fy - 865}`} stroke={C.line} strokeWidth={4} />
        </g>
      )}

      {/* tangga kanan menaik ke atas */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i}>
          <rect x={812 + i * 6} y={fy - 560 - i * 96} width={268 - i * 30} height={36} rx={6} fill={C.surface} stroke={C.ink} strokeWidth={4} />
          <rect x={864 + i * 6} y={fy - 560 - i * 96} width={120 - i * 18} height={36} fill={C.crimsonInk} opacity={0.75} />
          <rect x={880 + i * 6} y={fy - 652 - i * 96} width={8} height={92} fill={C.line} opacity={0.7} />
        </g>
      ))}
      <path d={`M812 ${fy - 560} L880 ${fy - 1080}`} stroke={C.line} strokeWidth={8} strokeLinecap="round" />
      <rect x={798} y={fy - 630} width={22} height={140} rx={8} fill={C.slateDeep} stroke={C.ink} strokeWidth={3} />

      {/* sofa kiri bawah */}
      <g>
        <rect x={64} y={fy - 330} width={380} height={210} rx={26} fill={C.surface} stroke={C.ink} strokeWidth={5} />
        <rect x={64} y={fy - 410} width={380} height={120} rx={26} fill={C.surface} stroke={C.ink} strokeWidth={5} />
        <rect x={96} y={fy - 376} width={145} height={95} rx={18} fill={C.panel} stroke={C.line} strokeWidth={3} />
        <rect x={262} y={fy - 376} width={145} height={95} rx={18} fill={C.panel} stroke={C.line} strokeWidth={3} />
        {[140, 185, 305, 350].map((bx) => (
          <circle key={bx} cx={bx} cy={fy - 328} r={4} fill={C.line} opacity={0.8} />
        ))}
        <rect x={118} y={fy - 372} width={62} height={58} rx={12} fill={C.crimsonDeep} stroke={C.ink} strokeWidth={3} transform={`rotate(-7 149 ${fy - 343})`} />
        <rect x={320} y={fy - 368} width={58} height={54} rx={12} fill={C.gold} opacity={0.55} stroke={C.ink} strokeWidth={3} transform={`rotate(6 349 ${fy - 341})`} />
        <rect x={52} y={fy - 350} width={46} height={190} rx={18} fill={C.slateDeep} stroke={C.ink} strokeWidth={4} />
        <rect x={412} y={fy - 350} width={46} height={190} rx={18} fill={C.slateDeep} stroke={C.ink} strokeWidth={4} />
      </g>

      {/* lampu berdiri kanan sofa */}
      <g>
        <ellipse cx={685} cy={fy - 88} rx={150} ry={24} fill={C.flash} opacity={0.1 * lampOn} />
        <rect x={679} y={fy - 540} width={12} height={440} fill={C.ink} />
        <ellipse cx={685} cy={fy - 96} rx={52} ry={12} fill={C.ink} />
        <path d={`M62${7} ${fy - 700} L76${3} ${fy - 700} L73${1} ${fy - 830} L65${9} ${fy - 830} Z`} fill={C.gold} opacity={0.3 + 0.6 * lampOn} stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
      </g>

      {/* bufet rendah tengah-kanan */}
      <rect x={610} y={fy - 250} width={310} height={130} rx={10} fill={C.panel} stroke={C.ink} strokeWidth={4} />
      <line x1={765} y1={fy - 250} x2={765} y2={fy - 120} stroke={C.line} strokeWidth={4} />
      <circle cx={745} cy={fy - 185} r={6} fill={C.gold} />
      <circle cx={785} cy={fy - 185} r={6} fill={C.gold} />
      {/* telepon meja + pigura kecil di atas bufet */}
      <g>
        <rect x={632} y={fy - 292} width={72} height={42} rx={10} fill={C.ink} stroke={C.line} strokeWidth={3} />
        <circle cx={650} cy={fy - 276} r={8} fill={C.gold} opacity={0.8} />
        <circle cx={674} cy={fy - 284} r={5} fill={C.crimson} opacity={0.85} />
        <path d={`M636 ${fy - 250} Q668 ${fy - 268} 700 ${fy - 250} L700 ${fy - 242} L636 ${fy - 242} Z`} fill={C.slateDeep} />
        <rect x={852} y={fy - 308} width={44} height={58} rx={4} fill={C.ivory} opacity={0.75} stroke={C.gold} strokeWidth={3} transform={`rotate(4 874 ${fy - 279})`} />
        <circle cx={874} cy={fy - 282} r={9} fill={C.slateDeep} transform={`rotate(4 874 ${fy - 279})`} />
      </g>

      {/* meja kopi rendah depan */}
      <rect x={150} y={fy - 120} width={420} height={30} rx={10} fill={C.slateDeep} stroke={C.ink} strokeWidth={4} />
      <rect x={176} y={fy - 90} width={22} height={86} fill={C.ink} />
      <rect x={522} y={fy - 90} width={22} height={86} fill={C.ink} />
      <rect x={300} y={fy - 146} width={86} height={26} rx={6} fill={C.paper} opacity={0.85} />
      <circle cx={470} cy={fy - 132} r={14} fill={C.ivory} opacity={0.9} />
      <circle cx={470} cy={fy - 134} r={9} fill="#2A1D12" opacity={0.85} />
      <ellipse cx={210} cy={fy - 124} rx={30} ry={9} fill={C.slateDeep} stroke={C.line} strokeWidth={2} />
    </g>
  );
}

export default RoomInterior;
