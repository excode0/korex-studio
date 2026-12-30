import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLOR, FONT } from "./tokens";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Visualisasi data perkara Asabri — semua angka dari narasi terverifikasi
 * (BPK, amar PN/PT, status inkrah). "Sebagian kecil" terealisasi digambarkan
 * sebagai baris arsir tanpa angka pasti, karena sumber tidak menyebut angka.
 */

export interface SentenceRow { name: string; years: number | null; label: string }

/** Bar horizontal masa vonis (skala maks 20 tahun). years=null -> NIHIL. */
export function SentenceBars({ at = 0, w = 960, rows, maxYears = 20 }: {
  at?: number; w?: number; rows: SentenceRow[]; maxYears?: number;
}) {
  const frame = useCurrentFrame();
  return (
    <div style={{ width: w }}>
      {rows.map((r, i) => {
        const p = interpolate(frame, [at + i * 16, at + i * 16 + 34], [0, 1], clamp);
        const frac = r.years === null ? 0 : r.years / maxYears;
        return (
          <div key={r.name} style={{ display: "flex", alignItems: "center", gap: 16, marginTop: i === 0 ? 0 : 13, opacity: p }}>
            <div style={{ width: 310, flexShrink: 0, fontFamily: FONT.mono, fontWeight: 700, fontSize: 16, letterSpacing: "0.05em", color: COLOR.ivory }}>{r.name.toUpperCase()}</div>
            <div style={{ flex: 1, height: 22, background: "rgba(244,240,232,0.10)", position: "relative" }}>
              <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${frac * 100 * p}%`, background: r.years === null ? "transparent" : r.years >= 18 ? COLOR.crimson : COLOR.gold }} />
              {r.years === null && (
                <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", paddingLeft: 10, fontFamily: FONT.mono, fontWeight: 700, fontSize: 13, letterSpacing: "0.18em", color: COLOR.crimson }}>NIHIL — SUDAH SEUMUR HIDUP DI JIWASRAYA</div>
              )}
            </div>
            <div style={{ width: 92, flexShrink: 0, textAlign: "right", fontFamily: FONT.serif, fontSize: 30, lineHeight: 1, color: r.years === null ? COLOR.crimson : COLOR.ivory }}>{r.label}</div>
          </div>
        );
      })}
    </div>
  );
}

/** Perbandingan kerugian BPK vs uang pengganti vs realisasi (kualitatif). */
export function RecoveryBars({ at = 0, w = 960 }: { at?: number; w?: number }) {
  const frame = useCurrentFrame();
  const rows = [
    { label: "KERUGIAN NEGARA MENURUT BPK", value: 22.78, text: "Rp22,78 T", color: COLOR.crimson },
    { label: "UANG PENGGANTI YANG DITETAPKAN", value: 19.97, text: "Rp19,97 T", color: COLOR.gold },
  ];
  const p3 = interpolate(frame, [at + 44, at + 78], [0, 1], clamp);
  return (
    <div style={{ width: w }}>
      {rows.map((r, i) => {
        const p = interpolate(frame, [at + i * 22, at + i * 22 + 36], [0, 1], clamp);
        return (
          <div key={r.label} style={{ marginTop: i === 0 ? 0 : 18, opacity: p }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <span style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 14, letterSpacing: "0.12em", color: COLOR.slate }}>{r.label}</span>
              <span style={{ fontFamily: FONT.serif, fontSize: 34, color: COLOR.ivory }}>{r.text}</span>
            </div>
            <div style={{ height: 26, background: "rgba(244,240,232,0.10)", marginTop: 8 }}>
              <div style={{ height: "100%", width: `${(r.value / 22.78) * 100 * p}%`, background: r.color }} />
            </div>
          </div>
        );
      })}
      <div style={{ marginTop: 18, opacity: p3 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <span style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 14, letterSpacing: "0.12em", color: COLOR.slate }}>TEREALISASI — MENURUT LAPORAN 5 JULI 2025</span>
          <span style={{ fontFamily: FONT.serif, fontSize: 28, color: COLOR.coral }}>Sebagian kecil</span>
        </div>
        <div style={{
          height: 26, marginTop: 8, background: "rgba(224,100,83,0.20)", border: "1px dashed rgba(224,100,83,0.7)",
          display: "flex", alignItems: "center", paddingLeft: 12,
          fontFamily: FONT.mono, fontSize: 12, letterSpacing: "0.08em", color: "rgba(244,240,232,0.75)",
        }}>ANGKA PASTI TIDAK DISEBUTKAN DALAM SUMBER — TIDAK DIGAMBAR SEBAGAI NILAI</div>
      </div>
    </div>
  );
}

/** Slope chart vonis PN → PT DKI (naik = merah, turun = emas). */
export function SlopeChart({ at = 0, w = 960, h = 300 }: { at?: number; w?: number; h?: number }) {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 70], [0, 1], clamp);
  const data = [
    { name: "ADAM DAMIRI", pn: 20, pt: 15 },
    { name: "SONNY WIDJAJA", pn: 20, pt: 18 },
    { name: "BACHTIAR EFFENDI", pn: 15, pt: 12 },
    { name: "HARI SETIANTO", pn: 15, pt: 12 },
    { name: "LUKMAN PURNOMOSIDI", pn: 10, pt: 13 },
    { name: "JIMMY SUTOPO", pn: 13, pt: 15 },
  ];
  const y = (v: number) => 256 - (v / 20) * 214;
  const pnDy: Record<string, number> = {
    "ADAM DAMIRI": -14, "SONNY WIDJAJA": 20, "BACHTIAR EFFENDI": -16,
    "HARI SETIANTO": 22, "LUKMAN PURNOMOSIDI": 5, "JIMMY SUTOPO": -18,
  };
  const ptDy: Record<string, number> = {
    "ADAM DAMIRI": 24, "SONNY WIDJAJA": 5, "BACHTIAR EFFENDI": -16,
    "HARI SETIANTO": 26, "LUKMAN PURNOMOSIDI": 6, "JIMMY SUTOPO": -14,
  };
  return (
    <div style={{ width: w, height: h }}>
      <svg viewBox="0 0 960 300" width="100%" height="100%">
        {[0, 5, 10, 15, 20].map((v) => (
          <g key={v}>
            <line x1="210" y1={y(v)} x2="750" y2={y(v)} stroke="rgba(244,240,232,0.10)" strokeWidth="1" />
            {(v === 0 || v === 20) && <text x="196" y={y(v) + 5} textAnchor="end" fontFamily={FONT.mono} fontSize="12" fill={COLOR.slate}>{v} th</text>}
          </g>
        ))}
        <text x="210" y="24" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" letterSpacing="0.14em" fill={COLOR.ivory}>PN TIPIKOR</text>
        <text x="750" y="24" textAnchor="middle" fontFamily={FONT.mono} fontWeight="700" fontSize="13" letterSpacing="0.14em" fill={COLOR.gold}>PT DKI</text>
        {data.map((d, i) => {
          const up = d.pt > d.pn;
          const col = up ? COLOR.crimson : COLOR.gold;
          const lp = interpolate(frame, [at + i * 12, at + i * 12 + 30], [0, 1], clamp);
          return (
            <g key={d.name} opacity={lp}>
              <line x1="210" y1={y(d.pn)} x2={210 + 540 * lp} y2={y(d.pt)} stroke={col} strokeWidth="3" strokeDasharray="100" strokeDashoffset={100 * (1 - lp)} pathLength={100} />
              <circle cx="210" cy={y(d.pn)} r="6" fill={COLOR.inkDeep} stroke={col} strokeWidth="2.4" />
              <circle cx="750" cy={y(d.pt)} r="6" fill={col} />
              <text x="196" y={y(d.pn) + (pnDy[d.name] ?? 5)} textAnchor="end" fontFamily={FONT.mono} fontWeight="700" fontSize="13" fill={COLOR.ivory}>{d.pn}</text>
              <text x="766" y={y(d.pt) + (ptDy[d.name] ?? 5)} fontFamily={FONT.mono} fontWeight="700" fontSize="14" fill={col}>{d.pt} th</text>
            </g>
          );
        })}
        <text x="480" y="294" textAnchor="middle" fontFamily={FONT.mono} fontSize="11" letterSpacing="0.14em" fill={COLOR.slate}>TIAP GARIS = SATU TERDAKWA (URUTAN &amp; NAMA PADA KARTU DI ATAS) · PN → PT DKI</text>
      </svg>
    </div>
  );
}

/** Dumbbell PN → PT per terdakwa: titik awal (PN) ke titik akhir (PT) pada skala 0–20 th. */
export function BandDumbbells({ at = 0, w = 960 }: { at?: number; w?: number }) {
  const frame = useCurrentFrame();
  const data = [
    { name: "ADAM DAMIRI", pn: 20, pt: 15 },
    { name: "SONNY WIDJAJA", pn: 20, pt: 18 },
    { name: "BACHTIAR EFFENDI", pn: 15, pt: 12 },
    { name: "HARI SETIANTO", pn: 15, pt: 12 },
    { name: "LUKMAN PURNOMOSIDI", pn: 10, pt: 13 },
    { name: "JIMMY SUTOPO", pn: 13, pt: 15 },
  ];
  return (
    <div style={{ width: w }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT.mono, fontWeight: 700, fontSize: 13, letterSpacing: "0.14em" }}>
        <span style={{ color: COLOR.ivory }}>PN TIPIKOR</span>
        <span style={{ color: COLOR.gold }}>PT DKI</span>
      </div>
      <div style={{ position: "relative", height: 10, marginTop: 10 }}>
        {[0, 5, 10, 15, 20].map((v) => (
          <div key={v} style={{ position: "absolute", left: `${(v / 20) * 100}%`, top: 0, width: 1, height: 10, background: "rgba(244,240,232,0.25)" }} />
        ))}
      </div>
      {data.map((d, i) => {
        const p = interpolate(frame, [at + i * 16, at + i * 16 + 36], [0, 1], clamp);
        const up = d.pt > d.pn;
        const col = up ? COLOR.crimson : COLOR.gold;
        const x1 = (d.pn / 20) * 100;
        const x2 = (d.pt / 20) * 100;
        const left = Math.min(x1, x2);
        const width = Math.abs(x2 - x1) * p;
        return (
          <div key={d.name} style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 15, opacity: p }}>
            <div style={{ width: 300, flexShrink: 0, fontFamily: FONT.mono, fontWeight: 700, fontSize: 16, letterSpacing: "0.04em", color: COLOR.ivory }}>{d.name}</div>
            <div style={{ flex: 1, position: "relative", height: 26 }}>
              <div style={{ position: "absolute", left: 0, right: 0, top: 12, height: 2, background: "rgba(244,240,232,0.14)" }} />
              <div style={{ position: "absolute", left: `${left}%`, top: 11, height: 4, width: `${width}%`, background: col }} />
              <div style={{ position: "absolute", left: `calc(${x1}% - 8px)`, top: 5, width: 16, height: 16, borderRadius: "50%", background: COLOR.inkDeep, border: `3px solid ${col}` }} />
              <div style={{ position: "absolute", left: `calc(${x2}% - 8px)`, top: 5, width: 16, height: 16, borderRadius: "50%", background: col, opacity: p }} />
            </div>
            <div style={{ width: 168, flexShrink: 0, fontFamily: FONT.mono, fontSize: 17, color: "rgba(244,240,232,0.72)" }}>
              {d.pn} <span style={{ color: col }}>→</span> <strong style={{ color: col }}>{d.pt} th</strong>
            </div>
          </div>
        );
      })}
      <div style={{ marginTop: 14, fontFamily: FONT.mono, fontSize: 11, letterSpacing: "0.14em", color: COLOR.slate }}>PERUBAHAN VONIS PN → PT DKI · MEI 2022 · ○ TITIK AWAL (PN) ● TITIK AKHIR (PT)</div>
    </div>
  );
}

/** Strip tanggal horizontal dengan garis tergambar. */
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
            <div key={it.date} style={{ opacity: on, textAlign: align as React.CSSProperties["textAlign"], position: "relative", zIndex: 2, maxWidth: 230 }}>
              <div style={{ width: 18, height: 18, marginLeft: align === "flex-start" ? 0 : "auto", marginRight: align === "flex-start" ? "auto" : 0, background: COLOR.inkDeep, border: `3px solid ${i === items.length - 1 ? COLOR.crimson : COLOR.gold}` }} />
              <div style={{ marginTop: 10, fontFamily: FONT.mono, fontWeight: 700, fontSize: 15, color: i === items.length - 1 ? COLOR.crimson : COLOR.gold }}>{it.date}</div>
              <div style={{ marginTop: 4, fontFamily: FONT.body, fontWeight: 600, fontSize: 18, lineHeight: 1.25, color: COLOR.ivory }}>{it.label}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
