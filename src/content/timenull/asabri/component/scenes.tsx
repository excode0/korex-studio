import { Narasi } from "./narasi";
import React from "react";
import { chapterFrames } from "../../../../lib/story";
import type { SceneProps } from "../../../dossier-types";
import { COLOR, FONT, SAFE } from "./tokens";
import { PHOTOS } from "./footage";
import {
  Board, Progress, Meta, Kicker, Headline, Reveal, PhotoPlate, Stamp,
  PaperCard, PaperLabel, PaperRule, DataRow, CreditLine, FadeBlock, BigStat,
  atWord, lineStarts,
} from "./primitives";
import { SentenceBars, RecoveryBars, BandDumbbells, DateStrip } from "./svg-animation";

function VerdictRow({ name, term, at, accent = COLOR.paperInk, sub }: {
  name: string; term: string; at: number; accent?: string; sub?: string;
}) {
  return (
    <FadeBlock at={at}>
      <div style={{
        display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 24,
        padding: "15px 0", borderBottom: "1px solid rgba(26,23,18,0.16)",
      }}>
        <div>
          <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 17, letterSpacing: "0.08em", color: COLOR.paperInk }}>
            {name.toUpperCase()}
          </div>
          {sub ? (
            <div style={{ marginTop: 4, fontFamily: FONT.mono, fontSize: 13, letterSpacing: "0.03em", color: "rgba(26,23,18,0.58)" }}>
              {sub}
            </div>
          ) : null}
        </div>
        <div style={{ fontFamily: FONT.serif, fontSize: 42, lineHeight: 1, color: accent, whiteSpace: "nowrap" }}>
          {term}
        </div>
      </div>
    </FadeBlock>
  );
}

function ShiftRow({ name, from, to, at, up }: {
  name: string; from: string; to: string; at: number; up: boolean;
}) {
  return (
    <FadeBlock at={at}>
      <div style={{
        display: "flex", alignItems: "center", gap: 18,
        padding: "14px 0", borderBottom: "1px solid rgba(26,23,18,0.16)",
      }}>
        <div style={{ width: 330, flexShrink: 0, fontFamily: FONT.mono, fontWeight: 700, fontSize: 16, letterSpacing: "0.06em", color: COLOR.paperInk }}>
          {name.toUpperCase()}
        </div>
        <div style={{ fontFamily: FONT.mono, fontSize: 24, color: "rgba(26,23,18,0.55)", textDecoration: "line-through" }}>
          {from}
        </div>
        <div style={{ fontFamily: FONT.body, fontWeight: 600, fontSize: 26, color: "rgba(26,23,18,0.6)" }}>→</div>
        <div style={{ fontFamily: FONT.serif, fontSize: 40, lineHeight: 1, color: up ? COLOR.crimson : COLOR.paperInk }}>
          {to}
        </div>
        <div style={{
          marginLeft: "auto", fontFamily: FONT.mono, fontWeight: 700, fontSize: 12, letterSpacing: "0.14em",
          color: up ? COLOR.crimson : "#8B6B22",
        }}>
          {up ? "NAIK" : "TURUN"}
        </div>
      </div>
    </FadeBlock>
  );
}

export function PrologScene({ chapter, index, total }: SceneProps) {
  const dur = chapterFrames(chapter);
  const sentences = chapter.lines[0].match(/[^.]+\.?/g)?.map((s) => s.trim()).filter(Boolean) ?? [chapter.lines[0]];
  const s1 = sentences[0] ?? "";
  const s2 = sentences[1] ?? "";
  const s3 = sentences.slice(2).join(" ");
  const t2 = Math.round(dur * 0.3);
  const t3 = Math.round(dur * 0.58);
  return (
    <Board tone="deep">
      <Progress index={index} total={total} dur={dur} />
      <Meta left="KOREX — BERKAS 03" right="2012 — 2025" sub="PT ASABRI (PERSERO) · JAKARTA" />
      <PhotoPlate
        photo={PHOTOS.gedungAsabri}
        x={SAFE.left} y={140} w={SAFE.width} h={470} zoomTo={1.05}
        note="Foto konteks institusi — Gedung Asabri, Jakarta. Bukan lokasi penempatan dana."
        footageChapterId="prolog"
      />
      <Kicker y={724}>KASUS ASABRI · JAKARTA</Kicker>
      <Reveal at={4} y={768} size={56} maxWidth={950}>{s1}</Reveal>
      <Reveal at={t2} y={984} size={31} color={COLOR.slate} serif={false}>{s2}</Reveal>
      <Reveal at={t3} y={1112} size={42} color={COLOR.gold}>{s3}</Reveal>
      <div style={{ position: "absolute", left: SAFE.left, top: 1430, width: SAFE.width, zIndex: 22 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT.mono, fontSize: 16, letterSpacing: "0.14em", color: COLOR.slate }}>
          <span>1 JAN 2012</span>
          <span style={{ color: COLOR.gold }}>31 MEI 2021</span>
          <span>5 JULI 2025</span>
        </div>
        <div style={{ position: "relative", height: 1, background: COLOR.line, marginTop: 10 }}>
          <div style={{ position: "absolute", left: "50%", top: -4, width: 9, height: 9, background: COLOR.gold, transform: "translateX(-50%)" }} />
        </div>
      </div>
      <CreditLine left="KOREX — DOKUMENTER KRIMINAL" right="SUMBER: BPK, ANTARA, BISNIS" />
    </Board>
  );
}

export function MandatScene({ chapter, index, total }: SceneProps) {
  const dur = chapterFrames(chapter);
  const starts = lineStarts(chapter.lines, dur);
  const tIuran = atWord(starts, chapter.lines, /delapan/i);
  const tRisiko = atWord(starts, chapter.lines, /kecurangan|berisiko tinggi/i);
  const tHasil = atWord(starts, chapter.lines, /tidak memberikan keuntungan/i);
  return (
    <Board>
      <Progress index={index} total={total} dur={dur} />
      <Meta left="JAKARTA" right="2012 — 2019" sub="DANA PESERTA" />
      <Kicker>BAB 1 · MANDAT</Kicker>
      <Headline size={68}>{chapter.headline}</Headline>
      <PaperCard y={382} h={604} delay={8}>
        <PaperLabel>VISUALISASI ALIRAN DANA — BUKAN DOKUMEN RESMI</PaperLabel>
        <div style={{ marginTop: 8, fontFamily: FONT.serif, fontSize: 50, lineHeight: 1.05, color: COLOR.paperInk }}>
          Dana peserta
        </div>
        <div style={{ marginTop: 8, fontFamily: FONT.mono, fontSize: 15, letterSpacing: "0.06em", color: "rgba(26,23,18,0.58)" }}>
          Tabungan Hari Tua · Akumulasi Iuran Pensiun
        </div>
        <PaperRule />
        <DataRow label="PESERTA" value="TNI · Polri · ASN Kemhan" at={22} />
        <DataRow label="IURAN" value="Sekitar 8% dari gaji pokok" at={Math.max(34, tIuran)} />
        <DataRow label="RISIKO" value="Saham & reksa dana berisiko tinggi, tidak likuid" at={Math.max(48, tRisiko)} />
        <FadeBlock at={Math.max(52, tRisiko)} style={{ marginTop: 16 }}>
          <div style={{
            display: "inline-block", border: `4px solid ${COLOR.crimson}`, padding: "8px 15px",
            transform: "rotate(-2deg)", color: COLOR.crimson, fontFamily: FONT.mono,
            fontWeight: 700, fontSize: 23, letterSpacing: "0.04em",
          }}>PENEMPATAN MELANGGAR HUKUM</div>
        </FadeBlock>
        <FadeBlock at={Math.max(64, tHasil)} style={{ marginTop: 18, fontFamily: FONT.body, fontWeight: 600, fontSize: 22, lineHeight: 1.36, color: "rgba(26,23,18,0.82)" }}>
          <span style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 13, letterSpacing: "0.14em", color: COLOR.crimson }}>TEMUAN BPK&nbsp;&nbsp;</span>
          Hasil investasi tidak memberikan keuntungan bagi Asabri.
        </FadeBlock>
        <FadeBlock at={Math.max(72, tHasil + 10)} style={{ marginTop: 18 }}>
          <div style={{ display: "flex", alignItems: "stretch", gap: 12 }}>
            {[
              { t: "GAJI POKOK", s: "Peserta TNI · Polri · ASN", c: COLOR.paperInk },
              { t: "IURAN ±8%", s: "Dipotong dari gaji pokok", c: COLOR.paperInk },
              { t: "PENEMPATAN BERISIKO", s: "Saham & reksa dana · tidak likuid", c: COLOR.crimson },
            ].map((b, i) => (
              <React.Fragment key={b.t}>
                {i > 0 ? <div style={{ alignSelf: "center", fontFamily: FONT.body, fontWeight: 800, fontSize: 26, color: "rgba(26,23,18,0.55)" }}>→</div> : null}
                <div style={{ flex: 1, border: `2px solid ${b.c}`, padding: "12px 14px" }}>
                  <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 16, letterSpacing: "0.04em", color: b.c }}>{b.t}</div>
                  <div style={{ fontFamily: FONT.body, fontWeight: 600, fontSize: 17, color: "rgba(26,23,18,0.72)", marginTop: 4 }}>{b.s}</div>
                </div>
              </React.Fragment>
            ))}
          </div>
          <div style={{ marginTop: 8, fontFamily: FONT.mono, fontSize: 11, letterSpacing: "0.12em", color: "rgba(26,23,18,0.5)" }}>ALUR DANA — VISUALISASI PENJELAS, BUKAN DOKUMEN RESMI</div>
        </FadeBlock>
      </PaperCard>
      <PhotoPlate
        photo={PHOTOS.bursaEfek}
        y={1044} h={398} label="KONTEKS PASAR MODAL — JAKARTA"
        note="Gedung Bursa Efek Indonesia. Bukan transaksi Asabri."
        footageChapterId="bab-1"
      />
      <Narasi chapter={chapter} dur={dur} />
      <CreditLine left="KOREX — BERKAS 03" right="SUMBER: BPK, CNN INDONESIA" />
    </Board>
  );
}

export function AuditScene({ chapter, index, total }: SceneProps) {
  const dur = chapterFrames(chapter);
  const starts = lineStarts(chapter.lines, dur);
  const tMinta = atWord(starts, chapter.lines, /15 Januari 2021/);
  const tSidang = atWord(starts, chapter.lines, /16 Agustus 2021/);
  const tAbsen = atWord(starts, chapter.lines, /COVID-19|Ilham/i);
  return (
    <Board>
      <Progress index={index} total={total} dur={dur} />
      <Meta left="JAKARTA" right="16 AGUSTUS 2021" sub="SIDANG PERTAMA" />
      <Kicker>BAB 2 · AUDIT</Kicker>
      <Headline size={64}>{chapter.headline}</Headline>
      <PaperCard y={382} h={600} delay={8}>
        <PaperLabel>VISUALISASI AUDIT BPK — BUKAN SALINAN LAPORAN</PaperLabel>
        <FadeBlock at={Math.max(20, tMinta)} style={{ marginTop: 14 }}>
          <BigStat n="Rp22,78 T" label="RP22.788.566.482.083 · PERIODE 2012–2019" at={Math.max(20, tMinta)} />
        </FadeBlock>
        <PaperRule />
        <DataRow label="DIMINTA" value="Kejaksaan Agung · 15 Januari 2021" at={Math.max(30, tMinta)} />
        <DataRow label="DISERAHKAN" value="BPK ke Kejagung · 27 Mei 2021" at={Math.max(48, tMinta + 40)} />
        <DataRow label="DIUMUMKAN" value="Konferensi pers BPK · 31 Mei 2021" at={Math.max(62, tMinta + 70)} />
      </PaperCard>
      <FadeBlock at={Math.max(56, tSidang)} style={{ position: "absolute", left: SAFE.left, top: 1120, width: SAFE.width, zIndex: 20 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", borderTop: `1px solid ${COLOR.line}`, borderBottom: `1px solid ${COLOR.line}` }}>
          {[
            ["DIDAKWA", "8 orang"],
            ["HADIR", "7 orang"],
            ["ABSEN", "Bachtiar Effendi · COVID-19"],
          ].map(([label, value], i) => (
            <div key={label} style={{ padding: "20px 20px 22px", borderLeft: i === 0 ? undefined : `1px solid ${COLOR.line}` }}>
              <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 12, letterSpacing: "0.18em", color: COLOR.gold }}>{label}</div>
              <div style={{ marginTop: 9, fontFamily: FONT.body, fontWeight: 600, fontSize: 25, lineHeight: 1.2, color: COLOR.ivory }}>{value}</div>
            </div>
          ))}
        </div>
      </FadeBlock>
      <FadeBlock at={Math.max(84, tAbsen)} style={{ position: "absolute", left: SAFE.left, top: 1320, width: SAFE.width, zIndex: 20 }}>
        <div style={{ fontFamily: FONT.mono, fontSize: 15, letterSpacing: "0.03em", color: COLOR.slate }}>
          ILHAM W. SIREGAR MENINGGAL 31 JULI 2021 — TIDAK IKUT DIADILI
        </div>
      </FadeBlock>
      <FadeBlock at={Math.max(40, tMinta)} style={{ position: "absolute", left: SAFE.left, top: 1392, width: SAFE.width, zIndex: 20 }}>
        <DateStrip at={Math.max(40, tMinta)} w={SAFE.width} items={[
          { date: "15 JAN 2021", label: "Kejagung meminta BPK menghitung" },
          { date: "27 MEI 2021", label: "BPK menyerahkan hasil" },
          { date: "31 MEI 2021", label: "Konferensi pers BPK" },
          { date: "16 AGU 2021", label: "Sidang pertama" },
        ]} />
      </FadeBlock>
      <Narasi chapter={chapter} dur={dur} />
      <CreditLine left="KOREX — BERKAS 03" right="SUMBER: BPK, ANTARA" />
    </Board>
  );
}

export function VonisPnScene({ chapter, index, total }: SceneProps) {
  const dur = chapterFrames(chapter);
  const starts = lineStarts(chapter.lines, dur);
  const tAdam = atWord(starts, chapter.lines, /Adam Rachmat Damiri/);
  const tLukman = atWord(starts, chapter.lines, /Lukman Purnomosidi/);
  const tHeru = atWord(starts, chapter.lines, /Heru Hidayat divonis nihil/);
  const tBayar = atWord(starts, chapter.lines, /Rp12,643 triliun/);
  return (
    <Board>
      <Progress index={index} total={total} dur={dur} />
      <Meta left="PENGADILAN TIPIKOR JAKARTA" right="4 JANUARI 2022" sub="AMAR TINGKAT PERTAMA" />
      <Kicker>BAB 3 · VONIS PN</Kicker>
      <Headline size={62}>{chapter.headline}</Headline>
      <PaperCard y={382} h={720} delay={8}>
        <PaperLabel>VISUALISASI AMAR PN — BUKAN SALINAN PUTUSAN</PaperLabel>
        <div style={{ marginTop: 6, fontFamily: FONT.mono, fontSize: 15, letterSpacing: "0.04em", color: "rgba(26,23,18,0.58)" }}>
          PN Tipikor Jakarta · 4–18 Januari 2022
        </div>
        <PaperRule margin="18px 0 8px" />
        <VerdictRow name="Adam Rachmat Damiri" term="20 th" at={Math.max(24, tAdam)} />
        <VerdictRow name="Sonny Widjaja" term="20 th" at={Math.max(38, tAdam + 16)} />
        <VerdictRow name="Bachtiar Effendi" term="15 th" at={Math.max(52, tAdam + 32)} />
        <VerdictRow name="Hari Setianto" term="15 th" at={Math.max(66, tAdam + 48)} />
        <VerdictRow name="Lukman Purnomosidi" term="10 th" at={Math.max(80, tLukman)} />
        <VerdictRow name="Jimmy Sutopo" term="13 th" at={Math.max(94, tLukman + 18)} />
        <VerdictRow
          name="Heru Hidayat" term="NIHIL" at={Math.max(108, tHeru)} accent={COLOR.crimson}
          sub="Sudah seumur hidup di Jiwasraya · wajib Rp12,643 T"
        />
        <FadeBlock at={Math.max(124, tBayar)} style={{ marginTop: "auto", paddingTop: 16, borderTop: "1px solid rgba(26,23,18,0.2)", fontFamily: FONT.body, fontWeight: 600, fontSize: 21, lineHeight: 1.34, color: "rgba(26,23,18,0.74)" }}>
          Benny Tjokrosaputro divonis nihil terpisah pada 12 Januari 2023.
        </FadeBlock>
      </PaperCard>
      <FadeBlock at={Math.max(30, tAdam)} style={{ position: "absolute", left: SAFE.left, top: 1148, width: SAFE.width, zIndex: 20 }}>
        <SentenceBars at={Math.max(30, tAdam)} w={SAFE.width} rows={[
          { name: "Adam Rachmat Damiri", years: 20, label: "20 th" },
          { name: "Sonny Widjaja", years: 20, label: "20 th" },
          { name: "Bachtiar Effendi", years: 15, label: "15 th" },
          { name: "Hari Setianto", years: 15, label: "15 th" },
          { name: "Lukman Purnomosidi", years: 10, label: "10 th" },
          { name: "Jimmy Sutopo", years: 13, label: "13 th" },
          { name: "Heru Hidayat", years: null, label: "NIHIL" },
        ]} />
      </FadeBlock>
      <Narasi chapter={chapter} dur={dur} />
      <CreditLine left="KOREX — BERKAS 03" right="SUMBER: DETIK, CNN, ANTARA" />
    </Board>
  );
}

export function BandingScene({ chapter, index, total }: SceneProps) {
  const dur = chapterFrames(chapter);
  const starts = lineStarts(chapter.lines, dur);
  const tAdam = atWord(starts, chapter.lines, /Adam Damiri/);
  const tHari = atWord(starts, chapter.lines, /Hari Setianto/);
  const tJimmy = atWord(starts, chapter.lines, /Jimmy Sutopo/);
  const tJurnal = atWord(starts, chapter.lines, /Jurnal hukum/);
  return (
    <Board tone="deep">
      <Progress index={index} total={total} dur={dur} />
      <Meta left="PENGADILAN TINGGI DKI JAKARTA" right="MEI 2022" sub="PUTUSAN BANDING" />
      <Kicker>BAB 4 · BANDING</Kicker>
      <Headline size={66}>{chapter.headline}</Headline>
      <PaperCard y={382} h={720} delay={8}>
        <PaperLabel>VISUALISASI PERUBAHAN VONIS — PN → PT DKI</PaperLabel>
        <div style={{ marginTop: 6, fontFamily: FONT.mono, fontSize: 15, letterSpacing: "0.04em", color: "rgba(26,23,18,0.58)" }}>
          Penerimaan putusan 27 Mei 2022 · kasasi JPU 6 Juni 2022
        </div>
        <PaperRule margin="18px 0 8px" />
        <ShiftRow name="Adam Damiri" from="20 th" to="15 th" at={Math.max(24, tAdam)} up={false} />
        <ShiftRow name="Sonny Widjaja" from="20 th" to="18 th" at={Math.max(38, tAdam + 16)} up={false} />
        <ShiftRow name="Bachtiar Effendi" from="15 th" to="12 th" at={Math.max(52, tHari)} up={false} />
        <ShiftRow name="Hari Setianto" from="15 th" to="12 th" at={Math.max(66, tHari + 16)} up={false} />
        <ShiftRow name="Lukman Purnomosidi" from="10 th" to="13 th" at={Math.max(80, tHari + 34)} up />
        <ShiftRow name="Jimmy Sutopo" from="13 th" to="15 th" at={Math.max(94, tJimmy)} up />
        <FadeBlock at={Math.max(110, tJurnal)} style={{ marginTop: "auto", paddingTop: 14 }}>
          <div style={{ borderLeft: `4px solid ${COLOR.crimson}`, paddingLeft: 14, fontFamily: FONT.body, fontWeight: 600, fontSize: 20, lineHeight: 1.34, color: "rgba(26,23,18,0.8)" }}>
            Jurnal hukum yang mengutip putusan MA melaporkan Lukman &amp; Jimmy <strong>19 tahun</strong> — salinan putusan belum diakses langsung.
          </div>
        </FadeBlock>
      </PaperCard>
      <FadeBlock at={Math.max(30, tAdam)} style={{ position: "absolute", left: SAFE.left, top: 1140, width: SAFE.width, zIndex: 20 }}>
        <BandDumbbells at={Math.max(30, tAdam)} w={SAFE.width} />
      </FadeBlock>
      <Narasi chapter={chapter} dur={dur} />
      <CreditLine left="KOREX — BERKAS 03" right="SUMBER: ANTARA, BISNIS, KUMPARAN, JHP UI" />
    </Board>
  );
}

export function InkrahScene({ chapter, index, total }: SceneProps) {
  const dur = chapterFrames(chapter);
  const starts = lineStarts(chapter.lines, dur);
  const tBenny = atWord(starts, chapter.lines, /Benny Tjokrosaputro divonis nihil/);
  const tHeru = atWord(starts, chapter.lines, /Banding Heru/);
  const tInkrah = atWord(starts, chapter.lines, /sudah inkrah/);
  const tSebagian = atWord(starts, chapter.lines, /sebagian kecil/);
  return (
    <Board>
      <Progress index={index} total={total} dur={dur} />
      <Meta left="JAKARTA" right="5 JULI 2025" sub="STATUS HUKUM" />
      <Kicker>BAB 5 · INKRAH</Kicker>
      <Headline size={68}>{chapter.headline}</Headline>
      <PaperCard y={382} h={640} delay={8}>
        <PaperLabel>VISUALISASI STATUS HUKUM — PER JULI 2025</PaperLabel>
        <PaperRule margin="16px 0 4px" />
        <FadeBlock at={Math.max(24, tBenny)}>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 24, padding: "16px 0", borderBottom: "1px solid rgba(26,23,18,0.16)" }}>
            <div>
              <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 16, letterSpacing: "0.1em", color: COLOR.crimson }}>BENNY TJOKROSAPUTRO</div>
              <div style={{ marginTop: 5, fontFamily: FONT.body, fontWeight: 600, fontSize: 23, lineHeight: 1.3, color: "rgba(26,23,18,0.78)" }}>
                Seumur hidup di Jiwasraya · banding dikuatkan 4 Des 2023
              </div>
            </div>
            <div style={{ fontFamily: FONT.serif, fontSize: 48, lineHeight: 1, color: COLOR.paperInk, whiteSpace: "nowrap" }}>Nihil</div>
          </div>
          <div style={{ fontFamily: FONT.mono, fontSize: 14, letterSpacing: "0.04em", color: "rgba(26,23,18,0.6)", padding: "8px 0 2px" }}>
            UANG PENGGANTI RP5,733 TRILIUN
          </div>
        </FadeBlock>
        <FadeBlock at={Math.max(56, tHeru)}>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 24, padding: "16px 0", borderBottom: "1px solid rgba(26,23,18,0.16)" }}>
            <div>
              <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 16, letterSpacing: "0.1em", color: COLOR.crimson }}>HERU HIDAYAT</div>
              <div style={{ marginTop: 5, fontFamily: FONT.body, fontWeight: 600, fontSize: 23, lineHeight: 1.3, color: "rgba(26,23,18,0.78)" }}>
                Seumur hidup di Jiwasraya · banding dikuatkan
              </div>
            </div>
            <div style={{ fontFamily: FONT.serif, fontSize: 48, lineHeight: 1, color: COLOR.paperInk, whiteSpace: "nowrap" }}>Nihil</div>
          </div>
          <div style={{ fontFamily: FONT.mono, fontSize: 14, letterSpacing: "0.04em", color: "rgba(26,23,18,0.6)", padding: "8px 0 2px" }}>
            UANG PENGGANTI RP12,643 TRILIUN
          </div>
        </FadeBlock>
        <FadeBlock at={Math.max(86, tInkrah)} style={{ marginTop: 18 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 28 }}>
            <div style={{ fontFamily: FONT.serif, fontSize: 64, lineHeight: 1, color: COLOR.paperInk }}>12 inkrah</div>
            <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 17, letterSpacing: "0.06em", color: COLOR.crimson }}>
              TOTAL UANG PENGGANTI RP19,97 T
            </div>
          </div>
        </FadeBlock>
        <FadeBlock at={Math.max(104, tSebagian)} style={{ marginTop: 14, fontFamily: FONT.body, fontWeight: 600, fontSize: 22, lineHeight: 1.36, color: "rgba(26,23,18,0.78)" }}>
          Realisasi pemulihan baru sebagian kecil menurut laporan 5 Juli 2025.
        </FadeBlock>
      </PaperCard>
      <FadeBlock at={Math.max(44, tHeru)} style={{ position: "absolute", left: SAFE.left, top: 1072, width: SAFE.width, zIndex: 20 }}>
        <RecoveryBars at={Math.max(44, tHeru)} w={SAFE.width} />
      </FadeBlock>
      <Narasi chapter={chapter} dur={dur} />
      <CreditLine left="KOREX — BERKAS 03" right="SUMBER: KOMPAS, DETIK, BISNIS" />
    </Board>
  );
}

export function VonisScene({ chapter, index, total }: SceneProps) {
  const dur = chapterFrames(chapter);
  const starts = lineStarts(chapter.lines, dur);
  const tNames = atWord(starts, chapter.lines, /Adam Damiri 15/);
  const tNihil = atWord(starts, chapter.lines, /Benny Tjokrosaputro dan Heru/);
  const tTotal = atWord(starts, chapter.lines, /Uang pengganti total/);
  return (
    <Board tone="deep">
      <Progress index={index} total={total} dur={dur} />
      <Meta left="STATUS PER 5 JULI 2025" right="12 TERPIDANA INKRAH" sub="PUTUSAN" />
      <Kicker>VONIS</Kicker>
      <Headline size={62}>{chapter.headline}</Headline>
      <PaperCard y={382} h={720} delay={8}>
        <PaperLabel>RINGKASAN AMAR TERAKHIR — BUKAN SALINAN PUTUSAN</PaperLabel>
        <PaperRule margin="16px 0 8px" />
        <VerdictRow name="Adam Damiri" term="15 th" at={Math.max(24, tNames)} />
        <VerdictRow name="Sonny Widjaja" term="18 th" at={Math.max(38, tNames + 16)} />
        <VerdictRow name="Bachtiar Effendi" term="12 th" at={Math.max(52, tNames + 32)} />
        <VerdictRow name="Hari Setianto" term="12 th" at={Math.max(66, tNames + 48)} />
        <VerdictRow name="Benny Tjokrosaputro" term="NIHIL" at={Math.max(86, tNihil)} accent={COLOR.crimson} sub="Uang pengganti Rp5,733 T" />
        <VerdictRow name="Heru Hidayat" term="NIHIL" at={Math.max(102, tNihil + 18)} accent={COLOR.crimson} sub="Uang pengganti Rp12,643 T" />
        <FadeBlock at={Math.max(120, tTotal)} style={{ marginTop: "auto", paddingTop: 16, borderTop: "1px solid rgba(26,23,18,0.2)", fontFamily: FONT.body, fontWeight: 600, fontSize: 21, lineHeight: 1.34, color: "rgba(26,23,18,0.76)" }}>
          Kerugian negara BPK <strong>Rp22,78 T</strong> berbeda dari uang pengganti total <strong>Rp19,97 T</strong>.
        </FadeBlock>
      </PaperCard>
      <Stamp
        text="INKRAH" sub="12 TERPIDANA · 5 JULI 2025"
        at={Math.max(40, tNames + 20)} x={620} y={935} rotate={-3} color={COLOR.crimson} size={26}
      />
      <FadeBlock at={Math.max(90, tTotal)} style={{ position: "absolute", left: SAFE.left, top: 1170, width: SAFE.width, zIndex: 20 }}>
        <DateStrip at={Math.max(90, tTotal)} w={SAFE.width} items={[
          { date: "4–18 JAN 2022", label: "Vonis PN Tipikor" },
          { date: "MEI 2022", label: "Vonis diubah di PT DKI" },
          { date: "12 JAN 2023", label: "Benny divonis nihil" },
          { date: "5 JUL 2025", label: "12 terpidana inkrah" },
        ]} />
      </FadeBlock>
      <Narasi chapter={chapter} dur={dur} />
      <CreditLine left="KOREX — BERKAS 03" right="SUMBER: ANTARA, BISNIS, DETIK, BPK" />
    </Board>
  );
}

export function SesudahScene({ chapter, index, total }: SceneProps) {
  const dur = chapterFrames(chapter);
  const starts = lineStarts(chapter.lines, dur);
  const tRapat = atWord(starts, chapter.lines, /1 Juli 2025/);
  const tSebagian = atWord(starts, chapter.lines, /sebagian kecil/);
  const tAset = atWord(starts, chapter.lines, /dilelang/);
  return (
    <Board tone="deep">
      <Progress index={index} total={total} dur={dur} />
      <PhotoPlate
        photo={PHOTOS.gedungAsabri}
        x={SAFE.left} y={118} w={SAFE.width} h={540} dim={0.68} zoomTo={1.05}
        note="Gedung Asabri, Jakarta — konteks institusi, bukan lokasi rapat."
        footageChapterId="sesudahnya"
      />
      <Meta left="SESUDAHNYA" right="5 JULI 2025" sub="KOMISI VI DPR" />
      <Kicker y={774}>ACT 07 · SESUDAHNYA</Kicker>
      <Reveal at={6} y={812} size={70} maxWidth={960}>{chapter.headline}</Reveal>
      <FadeBlock at={Math.max(22, tRapat)} style={{ position: "absolute", left: SAFE.left, top: 958, width: SAFE.width, zIndex: 24 }}>
        <div style={{ display: "flex", alignItems: "stretch", gap: 22 }}>
          <div style={{ width: 7, background: COLOR.gold, flexShrink: 0 }} />
          <div>
            <div style={{ fontFamily: FONT.serif, fontSize: 44, lineHeight: 1.08, color: COLOR.ivory }}>
              Pemulihan dipaparkan di DPR.
            </div>
            <div style={{ marginTop: 12, fontFamily: FONT.mono, fontSize: 16, letterSpacing: "0.05em", color: COLOR.slate }}>
              1 JULI 2025 · KOMISI VI DPR · DIRUT JEFFRY MANULLANG
            </div>
          </div>
        </div>
      </FadeBlock>
      <FadeBlock at={Math.max(58, tSebagian)} style={{ position: "absolute", left: SAFE.left, top: 1124, width: SAFE.width, zIndex: 24 }}>
        <RecoveryBars at={Math.max(58, tSebagian)} w={SAFE.width} />
      </FadeBlock>
      <FadeBlock at={Math.max(86, tAset)} style={{ position: "absolute", left: SAFE.left, top: 1470, width: SAFE.width, zIndex: 22 }}>
        <div style={{ fontFamily: FONT.mono, fontSize: 15, letterSpacing: "0.08em", color: COLOR.slate }}>
          ASET RAMPASAN DILELANG — PEMULIHAN DANA PESERTA BELUM SELESAI
        </div>
      </FadeBlock>
      <Narasi chapter={chapter} dur={dur} />
      <CreditLine left="KOREX — BERKAS 03" right="SUMBER: BISNIS, BPK" />
    </Board>
  );
}
