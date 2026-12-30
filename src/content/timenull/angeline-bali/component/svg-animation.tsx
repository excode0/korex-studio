import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLOR, FONT } from "./tokens";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Diagram penjelas khusus perkara Engeline — semua berlabel visualisasi,
 * bukan denah faktual lokasi kejadian (mengikuti prinsip dossier).
 */

/** Denah halaman abstrak: rumah + halaman + pin dekat kandang ayam. */
export function YardPlanDiagram({ at = 0, w = 960, h = 300 }: { at?: number; w?: number; h?: number }) {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 70], [0, 1], clamp);
  const pinP = interpolate(frame, [at + 55, at + 85], [0, 1], clamp);
  const dash = (len: number, show = p) => ({ strokeDasharray: len, strokeDashoffset: len * (1 - show) });
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <svg viewBox="0 0 960 300" width="100%" height="100%">
        <rect x="1" y="1" width="958" height="298" fill="rgba(6,8,12,0.88)" stroke="rgba(244,240,232,0.28)" />
        {/* halaman */}
        <rect x="36" y="44" width="620" height="214" fill="rgba(244,240,232,0.04)" stroke="rgba(244,240,232,0.5)" strokeWidth="1.4" strokeDasharray="6 5" opacity={p} />
        {/* rumah abstrak */}
        <g opacity={p}>
          <path d="M120 224 L120 128 L240 84 L360 128 L360 224 Z" fill="rgba(244,240,232,0.05)" stroke={COLOR.ivory} strokeWidth="2" {...dash(520)} />
          <path d="M120 168 H360 M240 168 V224" fill="none" stroke="rgba(244,240,232,0.6)" strokeWidth="1.3" {...dash(320)} />
          <text x="240" y="252" textAnchor="middle" fontFamily={FONT.mono} fontSize="13" letterSpacing="0.14em" fill={COLOR.ivory}>RUMAH</text>
        </g>
        {/* kandang ayam abstrak */}
        <g opacity={pinP}>
          <rect x="520" y="150" width="96" height="62" fill="rgba(201,67,81,0.12)" stroke={COLOR.crimson} strokeWidth="1.6" />
          <path d="M520 150 L568 122 L616 150" fill="none" stroke={COLOR.crimson} strokeWidth="1.6" />
          <line x1="544" y1="150" x2="544" y2="212" stroke={COLOR.crimson} strokeWidth="1" strokeOpacity="0.6" />
          <line x1="568" y1="150" x2="568" y2="212" stroke={COLOR.crimson} strokeWidth="1" strokeOpacity="0.6" />
          <line x1="592" y1="150" x2="592" y2="212" stroke={COLOR.crimson} strokeWidth="1" strokeOpacity="0.6" />
          <circle cx="568" cy="181" r={8 + (1 - pinP) * 10} fill="none" stroke={COLOR.crimson} strokeWidth="1.4" opacity={pinP} />
          <circle cx="568" cy="181" r="4" fill={COLOR.crimson} />
          <text x="568" y="252" textAnchor="middle" fontFamily={FONT.mono} fontSize="13" fontWeight="700" letterSpacing="0.12em" fill={COLOR.crimson}>DEKAT KANDANG AYAM</text>
        </g>
        {/* jalan */}
        <line x1="36" y1="284" x2="924" y2="284" stroke="rgba(140,153,162,0.55)" strokeWidth="1.2" strokeDasharray="16 12" opacity={p} />
        <text x="700" y="170" fontFamily={FONT.mono} fontSize="12" letterSpacing="0.14em" fill={COLOR.slate}>HALAMAN</text>
        <text x="700" y="196" fontFamily={FONT.body} fontSize="17" fill="rgba(244,240,232,0.75)">Tubuh ditemukan terkubur</text>
        <text x="700" y="222" fontFamily={FONT.body} fontSize="17" fill="rgba(244,240,232,0.75)">di dekat kandang ayam.</text>
        <text x="700" y="252" fontFamily={FONT.mono} fontSize="11" fill={COLOR.gold}>10 JUNI 2015 · PEMERIKSAAN ULANG</text>
        <text x="36" y="30" fontFamily={FONT.mono} fontSize="11" letterSpacing="0.16em" fill={COLOR.slate}>VISUALISASI HALAMAN — BUKAN DENAH FAKTUAL · BUKAN LOKASI KEJADIAN</text>
      </svg>
    </div>
  );
}

/** Strip hitung hari: 16 Mei → 10 Juni 2015 (25 hari), tick terisi bertahap. */
export function DayCountStrip({ at = 0, w = 960 }: { at?: number; w?: number }) {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 90], [0, 1], clamp);
  const filled = Math.round(p * 25);
  return (
    <div style={{ width: w }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT.mono, fontSize: 14, letterSpacing: "0.12em", color: COLOR.slate }}>
        <span>16 MEI 2015 · LAPORAN</span>
        <span style={{ color: COLOR.gold, fontWeight: 700 }}>25 HARI</span>
        <span>10 JUNI 2015 · DITEMUKAN</span>
      </div>
      <div style={{ display: "flex", gap: 5, marginTop: 12 }}>
        {Array.from({ length: 25 }).map((_, i) => (
          <div key={i} style={{ flex: 1, height: i === 24 ? 22 : 12, background: i < filled ? (i === 24 ? COLOR.crimson : COLOR.gold) : "rgba(244,240,232,0.14)" }} />
        ))}
      </div>
    </div>
  );
}

/** Jalur kasasi PN → PT → MA dengan animasi gambar garis. */
export function CassationSteps({ at = 0, w = 960, h = 210 }: { at?: number; w?: number; h?: number }) {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 80], [0, 1], clamp);
  const steps = [
    { tier: "TINGKAT PERTAMA", court: "PN DENPASAR", date: "29 FEB 2016", note: "Vonis" },
    { tier: "BANDING", court: "PT DENPASAR", date: "3 MEI 2016", note: "Dikuatkan" },
    { tier: "KASASI", court: "MAHKAMAH AGUNG", date: "26 OKT 2016", note: "Ditolak" },
  ];
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <svg viewBox="0 0 960 210" width="100%" height="100%">
        <line x1="30" y1="105" x2="930" y2="105" stroke="rgba(214,174,85,0.85)" strokeWidth="3" strokeDasharray="900" strokeDashoffset={900 * (1 - p)} />
        {steps.map((s, i) => {
          const cx = 170 + i * 310;
          const on = interpolate(frame, [at + i * 34, at + i * 34 + 24], [0, 1], clamp);
          return (
            <g key={s.court} opacity={on}>
              <rect x={cx - 132} y="38" width="264" height="134" fill={i === 2 ? "rgba(201,67,81,0.14)" : "rgba(6,8,12,0.9)"} stroke={i === 2 ? COLOR.crimson : "rgba(244,240,232,0.35)"} strokeWidth="1.6" />
              <circle cx={cx} cy="105" r="17" fill={COLOR.inkDeep} stroke={i === 2 ? COLOR.crimson : COLOR.gold} strokeWidth="2.4" />
              <path d={`M${cx - 8} 105 l6 6 l11 -12`} fill="none" stroke={i === 2 ? COLOR.crimson : COLOR.gold} strokeWidth="2.6" strokeLinecap="square" />
              <text x={cx} y="66" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" letterSpacing="0.18em" fill={COLOR.slate}>{s.tier}</text>
              <text x={cx} y="150" textAnchor="middle" fontFamily={FONT.display} fontWeight="800" fontSize="19" fill={COLOR.ivory}>{s.court}</text>
              <text x={cx} y="170" textAnchor="middle" fontFamily={FONT.mono} fontSize="12" fill={i === 2 ? COLOR.crimson : COLOR.gold}>{s.date} · {s.note.toUpperCase()}</text>
            </g>
          );
        })}
        <text x="30" y="198" fontFamily={FONT.mono} fontSize="11" letterSpacing="0.14em" fill={COLOR.slate}>ALUR PERKARA — SKEMATIS</text>
      </svg>
    </div>
  );
}

/** Strip tanggal generik: label + tanggal, garis tergambar bertahap. */
export function DateStrip({ at = 0, w = 960, items }: { at?: number; w?: number; items: Array<{ date: string; label: string }> }) {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 70], [0, 1], clamp);
  return (
    <div style={{ width: w, position: "relative" }}>
      <div style={{ display: "flex", justifyContent: "space-between", position: "relative" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 9, height: 2, background: "rgba(244,240,232,0.16)" }} />
        <div style={{ position: "absolute", left: 0, top: 9, height: 2, width: `${p * 100}%`, background: COLOR.gold }} />
        {items.map((it, i) => {
          const on = interpolate(frame, [at + i * 22, at + i * 22 + 18], [0, 1], clamp);
          const align = i === 0 ? "flex-start" : i === items.length - 1 ? "flex-end" : "center";
          return (
            <div key={it.date} style={{ opacity: on, textAlign: align as React.CSSProperties["textAlign"], position: "relative", zIndex: 2, maxWidth: 300 }}>
              <div style={{ width: 18, height: 18, marginLeft: align === "center" ? "auto" : align === "flex-end" ? "auto" : 0, marginRight: align === "center" ? "auto" : 0, background: COLOR.inkDeep, border: `3px solid ${i === items.length - 1 ? COLOR.crimson : COLOR.gold}` }} />
              <div style={{ marginTop: 10, fontFamily: FONT.mono, fontWeight: 700, fontSize: 16, letterSpacing: "0.08em", color: i === items.length - 1 ? COLOR.crimson : COLOR.gold }}>{it.date}</div>
              <div style={{ marginTop: 4, fontFamily: FONT.body, fontWeight: 600, fontSize: 19, lineHeight: 1.25, color: COLOR.ivory }}>{it.label}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Timbangan keadilan abstrak untuk bab persidangan. */
export function ScalesDiagram({ at = 0, w = 300, h = 240 }: { at?: number; w?: number; h?: number }) {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 60], [0, 1], clamp);
  const sway = Math.sin(frame / 38) * 2.2 * p;
  return (
    <div style={{ width: w, height: h }}>
      <svg viewBox="0 0 300 240" width="100%" height="100%">
        <g opacity={p} stroke={COLOR.gold} fill="none" strokeWidth="3" strokeLinecap="square">
          <line x1="150" y1="28" x2="150" y2="196" />
          <line x1="52" y1="52" x2="248" y2="52" transform={`rotate(${sway} 150 52)`} />
          <line x1="96" y1="196" x2="204" y2="196" />
          <line x1="150" y1="196" x2="112" y2="214" />
          <line x1="150" y1="196" x2="188" y2="214" />
        </g>
        <g opacity={p} transform={`rotate(${sway} 150 52)`} stroke={COLOR.gold} fill="none" strokeWidth="2.2">
          <line x1="62" y1="52" x2="42" y2="104" /><line x1="62" y1="52" x2="82" y2="104" />
          <path d="M28 104 A36 22 0 0 0 96 104 Z" fill="rgba(214,174,85,0.14)" />
          <line x1="238" y1="52" x2="218" y2="104" /><line x1="238" y1="52" x2="258" y2="104" />
          <path d="M204 104 A36 22 0 0 0 272 104 Z" fill="rgba(214,174,85,0.14)" />
        </g>
        <circle cx="150" cy="36" r="10" fill={COLOR.gold} opacity={p} />
        <text x="150" y="236" textAnchor="middle" fontFamily={FONT.mono} fontSize="10" letterSpacing="0.16em" fill={COLOR.slate}>ILUSTRASI — TIMBANGAN KEADILAN</text>
      </svg>
    </div>
  );
}
