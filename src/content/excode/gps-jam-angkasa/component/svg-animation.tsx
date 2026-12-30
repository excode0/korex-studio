import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../../../remotion/premium/tokens";
import type { CustomDiagramProps } from "../../../diagram-types";
import { EXDiagramShell as Shell } from "../../ui";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/navstar-2f.jpg";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const PHOTO = assetUrl(photo1);

function Satellite({ x, y, p, a, a2, ink }: { x: number; y: number; p: number; a: string; a2: string; ink: string }) {
  return (
    <g transform={`translate(${x} ${y})`} opacity={p}>
      <rect x="-22" y="-9" width="44" height="18" fill={a} />
      <rect x="-44" y="-12" width="16" height="24" fill={a2} opacity="0.85" />
      <rect x="28" y="-12" width="16" height="24" fill={a2} opacity="0.85" />
      <circle cx="0" cy="0" r="9" fill={ink} stroke={a2} strokeWidth="2" />
    </g>
  );
}

/** Diagram EXCODE GPS — biru data, grid teknis, animasi sinyal dan lingkaran jarak. */
export function GpsJamAngkasaDiagram({ chapter, w, h, at = 10, dir }: CustomDiagramProps) {
  const frame = useCurrentFrame();
  const a = dir.accent, a2 = dir.accent2, dg = dir.danger, iv = dir.ivory, mt = dir.muted;
  const t = Math.max(0, frame - at);
  const p = interpolate(t, [0, 36], [0, 1], clamp);
  const p2 = interpolate(t, [16, 54], [0.2, 1], clamp);
  const wave = (frame * 1.4) % 1;
  const orbit = frame * 0.012;

  switch (chapter.id) {
    case "prolog":
      return (
        <Shell title="GPS // SINYAL WAKTU" note="SATELIT → PONSEL" dir={dir} w={w} h={h} at={at}>
          <image href={PHOTO} x="0" y="50" width="720" height="310" preserveAspectRatio="xMidYMid slice" opacity={0.2 * p2} />
          <rect x="0" y="50" width="720" height="310" fill={dir.inkDeep} opacity={0.45} />
          {[
            { x: 170, y: 112 }, { x: 360, y: 96 }, { x: 550, y: 116 }, { x: 260, y: 172 }, { x: 472, y: 176 },
          ].map((s, i) => (
            <g key={i}>
              <Satellite x={s.x} y={s.y} p={p2} a={a} a2={a2} ink={dir.inkDeep} />
              <circle cx={s.x} cy={s.y} r={16 + 30 * ((wave + i * 0.2) % 1)} fill="none" stroke={a2} strokeWidth="1.6" opacity={(1 - ((wave + i * 0.2) % 1)) * 0.6 * p2} />
              <line x1={s.x} y1={s.y + 12} x2="360" y2="288" stroke={a2} strokeWidth="1.5" strokeDasharray="4 6" opacity={0.4 * p2} />
            </g>
          ))}
          <rect x="310" y="262" width="100" height="58" rx="9" fill={dir.panel} stroke={iv} strokeWidth="2.5" opacity={p2} />
          <rect x="322" y="274" width="76" height="34" fill={dir.inkDeep} stroke={a2} strokeWidth="1.5" />
          <text x="360" y="296" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={a2}>12:00:00</text>
          <text x="360" y="222" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv} opacity={p2}>MENDENGARKAN JAM DI LANGIT</text>
        </Shell>
      );

    case "bab-1":
      return (
        <Shell title="JAM ATOM // BROADCAST" note="WAKTU + POSISI" dir={dir} w={w} h={h} at={at}>
          <Satellite x={150} y={112} p={p2} a={a} a2={a2} ink={dir.inkDeep} />
          <rect x={92} y={150} width={116} height={58} fill={dir.panel} stroke={a2} strokeWidth="1.5" opacity={p2} />
          <text x="150" y="172" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={a2}>JAM ATOM</text>
          <text x="150" y="192" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={iv}>T + 0.000000</text>

          <line x1="210" y1="116" x2="540" y2="270" stroke={a2} strokeWidth="3" />
          <circle cx={210 + 330 * ((frame * 0.012) % 1)} cy={116 + 154 * ((frame * 0.012) % 1)} r="7" fill={dg} />
          <text x="376" y="176" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={a2} transform="rotate(25 376 176)">SINYAL SECEPAT CAHAYA</text>

          <rect x="520" y="250" width="120" height="70" rx="8" fill={dir.panel} stroke={iv} strokeWidth="2.5" opacity={p2} />
          <rect x="532" y="262" width="96" height="34" fill={dir.inkDeep} stroke={a} strokeWidth="1.5" />
          <text x="580" y="284" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={a}>PENERIMA</text>
          <text x="580" y="310" textAnchor="middle" fontFamily={FONT.mono} fontSize="10" fill={mt}>HITUNG SELISIH WAKTU</text>

          <text x="360" y="84" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={iv} opacity={p2}>SATELIT: "SEKARANG JAM SEKIAN, AKU DI SINI"</text>
          <text x="360" y="340" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={a2}>SELISIH WAKTU × KECEPATAN CAHAYA = JARAK</text>
        </Shell>
      );

    case "bab-2":
      return (
        <Shell title="TRILATERASI" note="3 SATELIT = 1 TITIK · KE-4 = KOREKSI JAM" dir={dir} w={w} h={h} at={at}>
          <circle cx="360" cy="196" r="118" fill="none" stroke={a2} strokeWidth="2" strokeDasharray="6 6" opacity={0.55 * p2} />
          <circle cx="360" cy="196" r="84" fill="none" stroke={a} strokeWidth="2" strokeDasharray="6 6" opacity={0.55 * p2} />
          <circle cx="360" cy="196" r="50" fill="none" stroke={iv} strokeWidth="2" strokeDasharray="6 6" opacity={0.45 * p2} />
          {[{ x: 238, y: 150, n: "S1" }, { x: 474, y: 142, n: "S2" }, { x: 452, y: 280, n: "S3" }].map((s) => (
            <g key={s.n} opacity={p2}>
              <Satellite x={s.x} y={s.y} p={p2} a={a} a2={a2} ink={dir.inkDeep} />
              <text x={s.x} y={s.y + 32} textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" fill={iv}>{s.n}</text>
            </g>
          ))}
          <g opacity={interpolate(t, [34, 62], [0, 1], clamp)}>
            <circle cx="360" cy="196" r="10" fill={a} />
            <circle cx="360" cy="196" r="22" fill="none" stroke={a} strokeWidth="2.5" />
            <text x="360" y="236" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" fill={a}>POSISIMU</text>
          </g>
          <rect x="520" y="72" width="154" height="60" fill={dir.panel} stroke={a2} strokeWidth="1.5" opacity={p2} />
          <text x="597" y="94" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="10.5" fill={a2}>SATELIT KE-4</text>
          <text x="597" y="114" textAnchor="middle" fontFamily={FONT.mono} fontSize="10" fill={iv}>KOREKSI JAM PONSEL</text>
          <text x="88" y="326" fontFamily={FONT.mono} fontSize="10.5" fill={mt}>JAM PONSEL TIDAK PRESISI SETARA JAM ATOM</text>
        </Shell>
      );

    case "bab-3":
      return (
        <Shell title="RELATIVITAS" note="+38 µs PER HARI" dir={dir} w={w} h={w === 0 ? h : h} at={at}>
          <g opacity={p2}>
            <path d="M180 126 C180 78 300 78 300 126" fill="none" stroke={mt} strokeWidth="2" />
            <ellipse cx="360" cy="200" rx="250" ry="70" fill="none" stroke={mt} strokeWidth="1.5" strokeDasharray="5 6" />
            <circle cx={360 + 250 * Math.cos(orbit)} cy={200 + 70 * Math.sin(orbit)} r="10" fill={a} />
            <circle cx="360" cy="256" r="44" fill={dir.panel} stroke={a2} strokeWidth="2.5" />
            <text x="360" y="262" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={a2}>BUMI</text>
            <line x1="360" y1="250" x2={360 + 186 * Math.cos(orbit)} y2={200 + 52 * Math.sin(orbit)} stroke={a2} strokeWidth="1.8" strokeDasharray="4 5" />
            <text x="540" y="150" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={iv}>JAM ORBIT</text>
            <text x="540" y="170" fontFamily={FONT.mono} fontWeight="700" fontSize="22" fill={a2}>+38 µs</text>
            <text x="540" y="190" fontFamily={FONT.mono} fontSize="10.5" fill={mt}>SETIAP HARI</text>
          </g>
          <rect x="56" y="84" width="200" height="92" fill={dir.panel} stroke={a} strokeWidth="1.5" opacity={p2} />
          <text x="70" y="108" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={a}>TANPA KOREKSI</text>
          <text x="70" y="140" fontFamily={FONT.display} fontWeight="800" fontSize="26" fill={dg}>±10 KM</text>
          <text x="70" y="162" fontFamily={FONT.mono} fontSize="10.5" fill={iv}>MELESET DALAM SEHARI</text>
          <text x="360" y="338" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11.5" fill={a2}>KECEPATAN + GRAVITASI MENGUBAH LAJU JAM</text>
        </Shell>
      );

    case "bab-4":
      return (
        <Shell title="SIAPA YANG MENGHITUNG" note="PONSEL, BUKAN SATELIT" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}>
            <rect x="120" y="88" width="180" height="114" fill={dir.panel} stroke={a2} strokeWidth="2" />
            <text x="210" y="118" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={a2}>SATELIT</text>
            <text x="210" y="146" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={iv}>JAM = 12:00:00</text>
            <text x="210" y="170" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={iv}>POS = (X, Y, Z)</text>
            <text x="210" y="190" textAnchor="middle" fontFamily={FONT.mono} fontSize="10" fill={mt}>HANYA MENYIARKAN</text>

            <line x1="300" y1="146" x2="430" y2="146" stroke={a2} strokeWidth="3" />
            <circle cx={300 + 130 * ((frame * 0.014) % 1)} cy="146" r="6" fill={dg} />

            <rect x="440" y="82" width="160" height="246" rx="18" fill={dir.panel} stroke={iv} strokeWidth="2.5" />
            <rect x="458" y="112" width="124" height="118" fill={dir.inkDeep} stroke={a} strokeWidth="2" />
            <text x="520" y="150" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={a}>CHIP PONSEL</text>
            <text x="520" y="176" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={a2}>JARAK</text>
            <text x="520" y="196" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={a2}>IRISAN</text>
            <text x="520" y="216" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={a2}>KOREKSI JAM</text>
            <text x="520" y="288" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="12" fill={iv}>POSISIMU</text>
          </g>
          <text x="360" y="342" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" fill={mt}>SEMUA MATEMATIKA SELESAI DALAM MILIDETIK</text>
        </Shell>
      );

    case "vonis":
      return (
        <Shell title="WAKTU = POSISI" note="GPS OUTPUT" dir={dir} w={w} h={h} at={at}>
          <g opacity={p2}>
            {[
              { x: 140, t: "JAM ATOM", s: "DI LANGIT", c: a2 },
              { x: 360, t: "CAHAYA", s: "SINYAL CEPAT", c: iv },
              { x: 580, t: "KOREKSI", s: "38 µs / HARI", c: a },
            ].map((s) => (
              <g key={s.t}>
                <rect x={s.x - 86} y="120" width="172" height="112" fill={dir.panel} stroke={s.c} strokeWidth="2" />
                <text x={s.x} y="166" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="22" fill={s.c}>{s.t}</text>
                <text x={s.x} y="194" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="11" fill={iv}>{s.s}</text>
              </g>
            ))}
            <line x1="226" y1="176" x2="270" y2="176" stroke={a2} strokeWidth="2.5" strokeDasharray="6 5" />
            <line x1="446" y1="176" x2="490" y2="176" stroke={a2} strokeWidth="2.5" strokeDasharray="6 5" />
          </g>
          <rect x="200" y="272" width="320" height="48" fill={dir.inkDeep} stroke={a2} strokeWidth="2" opacity={p2} />
          <text x="360" y="303" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="15" fill={a2} opacity={p2}>TITIK DI PETA TETAP JUJUR</text>
        </Shell>
      );

    default:
      return (
        <Shell title="EINSTEIN DI SAKU" note="38 µs / HARI" dir={dir} w={w} h={h} at={at}>
          {Array.from({ length: 26 }).map((_, i) => {
            const hh = 26 + 38 * Math.abs(Math.sin(i * 0.8)) + 16 * Math.abs(Math.cos(i * 0.41));
            const on = interpolate(t, [i * 2, i * 2 + 14], [0.1, 1], clamp);
            return <rect key={i} x={60 + i * 23} y={276 - hh} width="14" height={hh} fill={i % 6 === 2 ? a : a2} opacity={on * 0.88} />;
          })}
          <line x1="52" y1="280" x2="668" y2="280" stroke={iv} strokeOpacity="0.35" strokeWidth="2" />
          <text x="60" y="106" fontFamily={FONT.display} fontWeight="800" fontSize="28" fill={iv}>TANPA KOREKSI, PETA MELESET</text>
          <text x="60" y="138" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={a2}>±10 KM DALAM SEHARI · 38 µs PER HARI</text>
          <text x="60" y="320" fontFamily={FONT.mono} fontSize="11" fill={mt}>RELATIVITAS BEKERJA DI SETIAP PERJALANANMU</text>
        </Shell>
      );
  }
}

export const SvgAnimation = GpsJamAngkasaDiagram;
