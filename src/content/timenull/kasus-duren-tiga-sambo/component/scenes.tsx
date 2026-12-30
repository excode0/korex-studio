import { Narasi } from "./narasi";
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { chapterFrames, type Chapter } from "../../../../lib/story";
import { chunkStarts } from "../../../../lib/timing";
import { COLOR, FONT, SAFE } from "./tokens";
import { PHOTOS } from "./footage";
import {
  Board, Progress, Meta, Kicker, Headline, PhotoPlate, Stamp,
  PaperCard, PaperLabel, PaperRule, CreditLine, IdCard, atWord,
} from "./primitives";
import {
  AbstractHousePlan, CctvDiagram, RoomDiagram, RouteMap, ForensicDiagram, ScalesOfJustice,
  CassationPath, SixPeopleDiagram, MemorialFrame, TimelineGlyph, type TimelineGlyphKind,
} from "./svg-animation";
import {
  VERSION_CLAIMS, TIMELINE_05, FORENSIC_NUMBERS, FORENSIC_NOTES, VERDICT_MA, HUSBAND_NOTE,
} from "./story-data";

export type SceneProps = { chapter: Chapter; index: number; total: number };

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/* ---------------- helpers ---------------- */

function SoftIn({ at, style, dy = 14, children }: {
  at: number; style?: React.CSSProperties; dy?: number; children: React.ReactNode;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < at) return null;
  const p = spring({ frame: Math.max(0, frame - at), fps, config: { damping: 24, stiffness: 130 } });
  return (
    <div style={{
      ...style, opacity: Math.min(1, p),
      transform: `${style?.transform ?? ""} translateY(${(1 - Math.min(1, p)) * dy}px)`.trim(),
    }}>{children}</div>
  );
}

function Reveal({ at, x = SAFE.left, y, size = 50, color = COLOR.ivory, serif = true, maxWidth = 960, children }: {
  at: number; x?: number; y: number; size?: number; color?: string; serif?: boolean; maxWidth?: number; children: React.ReactNode;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, frame - at), fps, config: { damping: 24, stiffness: 110 } });
  return (
    <div style={{
      position: "absolute", left: x, top: y, maxWidth, zIndex: 22,
      fontFamily: serif ? FONT.serif : FONT.body, fontWeight: serif ? 400 : 600,
      fontSize: size, lineHeight: 1.12, color,
      opacity: Math.min(1, p), transform: `translateY(${(1 - Math.min(1, p)) * 18}px)`,
    }}>{children}</div>
  );
}

function Panel({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{
      position: "relative", overflow: "hidden",
      background: "rgba(6,8,12,0.86)",
      boxShadow: "0 20px 50px rgba(0,0,0,0.45)", ...style,
    }}>{children}</div>
  );
}

function BigNum({ n, label, at, size = 140 }: { n: string; label: string; at: number; size?: number }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, frame - at), fps, config: { damping: 22, stiffness: 150 } });
  return (
    <div style={{ flex: 1, opacity: Math.min(1, p), transform: `translateY(${(1 - Math.min(1, p)) * 14}px)` }}>
      <div style={{ fontFamily: FONT.serif, fontSize: size, lineHeight: 0.95, color: COLOR.paperInk }}>{n}</div>
      <div style={{ marginTop: 10, fontFamily: FONT.mono, fontWeight: 700, fontSize: 14, letterSpacing: "0.14em", color: "rgba(26,23,18,0.62)" }}>{label}</div>
    </div>
  );
}

function Row({ n, text, at }: { n: string; text: string; at: number }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, frame - at), fps, config: { damping: 24, stiffness: 120 } });
  return (
    <div style={{
      display: "flex", gap: 16, alignItems: "baseline", marginTop: 20,
      opacity: Math.min(1, p), transform: `translateX(${(1 - Math.min(1, p)) * -14}px)`,
    }}>
      <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 17, color: "rgba(26,23,18,0.45)" }}>{n}</div>
      <div style={{ fontFamily: FONT.body, fontWeight: 600, fontSize: 32, lineHeight: 1.22 }}>{text}</div>
    </div>
  );
}

function FindingRow({ text, at }: { text: string; at: number }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < at) return null;
  const p = spring({ frame: Math.max(0, frame - at), fps, config: { damping: 26, stiffness: 130 } });
  return (
    <div style={{ display: "flex", gap: 14, alignItems: "center", marginTop: 20, opacity: Math.min(1, p) }}>
      <div style={{ width: 12, height: 12, background: COLOR.crimson, flexShrink: 0 }} />
      <div style={{ fontFamily: FONT.body, fontWeight: 600, fontSize: 34, color: COLOR.paperInk }}>{text}</div>
    </div>
  );
}

/** Pita tanggal persisten — mengisi momen jeda antar-reveal agar layar tidak kosong. */
function DateStripRow({ items, at }: { items: Array<{ date: string; label: string }>; at: number }) {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "relative", paddingTop: 4 }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 13, height: 2, background: "rgba(244,240,232,0.16)" }} />
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        {items.map((it, i) => {
          const on = interpolate(frame, [at + i * 26, at + i * 26 + 20], [0, 1], clamp);
          return (
            <div key={it.date} style={{ opacity: on, maxWidth: 230 }}>
              <div style={{ width: 18, height: 18, background: COLOR.inkDeep, border: `3px solid ${i === items.length - 1 ? COLOR.crimson : COLOR.gold}` }} />
              <div style={{ marginTop: 10, fontFamily: FONT.mono, fontWeight: 700, fontSize: 16, letterSpacing: "0.06em", color: i === items.length - 1 ? COLOR.crimson : COLOR.gold }}>{it.date}</div>
              <div style={{ marginTop: 4, fontFamily: FONT.body, fontWeight: 600, fontSize: 19, lineHeight: 1.25, color: COLOR.ivory }}>{it.label}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------- scenes ---------------- */

/* SCENE 01 — HOOK: ADA YANG TIDAK COCOK */
export function HookScene({ chapter, index, total }: SceneProps) {
  const frame = useCurrentFrame();
  const dur = chapterFrames(chapter);
  const starts = chunkStarts(chapter.lines, dur);
  const tBaku = atWord(starts, chapter.lines, /baku tembak/i);
  const tTanya = atWord(starts, chapter.lines, /Tapi belakangan|pertanyaan besar/i);
  const strike = interpolate(frame, [tTanya, tTanya + 18], [0, 1], clamp);
  return (
    <Board>
      <Progress index={index} total={total} dur={dur} />
      <Meta left="KOREX — BERKAS 01" right="8 JULI 2022" sub="KASUS DUREN TIGA" />
      <PhotoPlate
        photo={PHOTOS.duren} x={SAFE.left} y={132} w={SAFE.width} h={470} delay={4} zoomTo={1.04}
        label="ARSIP LOKASI — KOMPLEKS POLRI DUREN TIGA"
        note="Foto arsip kawasan. Bukan footage malam kejadian."
        footageChapterId="prolog"
      >
        <AbstractHousePlan at={12} x={534} y={58} w={384} h={250} />
      </PhotoPlate>
      <Kicker y={632}>ADA YANG TIDAK COCOK</Kicker>
      <Reveal at={4} y={672} size={52} maxWidth={960}>
        Seorang polisi tewas di rumah dinas atasannya sendiri.
      </Reveal>
      <SoftIn at={tBaku} dy={12} style={{ position: "absolute", left: SAFE.left, top: 826, width: SAFE.width, zIndex: 22 }}>
        <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 14, letterSpacing: "0.2em", color: COLOR.slate }}>
          PENJELASAN AWAL PUBLIK
        </div>
        <div style={{ position: "relative", display: "inline-block", marginTop: 4 }}>
          <div style={{ fontFamily: FONT.serif, fontSize: 104, lineHeight: 1, color: COLOR.gold }}>BAKU TEMBAK?</div>
          <div style={{
            position: "absolute", left: -8, top: "52%", height: 6,
            width: `${strike * 104}%`, background: COLOR.crimson,
            transform: "rotate(-2deg)", opacity: strike > 0 ? 0.92 : 0,
          }} />
        </div>
      </SoftIn>
      <SoftIn at={tTanya} style={{ position: "absolute", left: SAFE.left, top: 1064, width: SAFE.width, zIndex: 22 }}>
        <div style={{ fontFamily: FONT.serif, fontSize: 58, lineHeight: 1.1, color: COLOR.ivory }}>
          LALU, MENGAPA<br />VERSINYA BERUBAH?
        </div>
      </SoftIn>
      <SoftIn at={tBaku} style={{ position: "absolute", left: SAFE.left, top: 1272, width: SAFE.width, zIndex: 22 }}>
        <DateStripRow at={tBaku} items={[
          { date: "8 JUL 2022", label: "Kejadian di Duren Tiga" },
          { date: "11 JUL 2022", label: "Versi awal disampaikan" },
          { date: "9 AGU 2022", label: "Titik balik keterangan" },
          { date: "8 AGU 2023", label: "Kasasi Mahkamah Agung" },
        ]} />
      </SoftIn>
      <CreditLine left="KOREX — DOKUMENTER KRIMINAL" right="SUMBER: PUTUSAN & KETERANGAN RESMI" />
    </Board>
  );
}

/* SCENE 02 — KENALI ORANG-ORANGNYA */
export function KenaliOrangScene({ chapter, index, total }: SceneProps) {
  const frame = useCurrentFrame();
  const dur = chapterFrames(chapter);
  const starts = chunkStarts(chapter.lines, dur);
  const tMagelang = atWord(starts, chapter.lines, /Sehari sebelum/i);
  const tPutri = atWord(starts, chapter.lines, /Putri Candrawathi|cerita dari Putri/i);
  const tKlaim = atWord(starts, chapter.lines, /Putri mengaku/i);
  const tCourt = atWord(starts, chapter.lines, /tidak dapat dibuktikan/i);
  const fadeMap = interpolate(frame, [tPutri, tPutri + 14], [1, 0], clamp);
  return (
    <Board>
      <Progress index={index} total={total} dur={dur} />
      <Meta left="KENALI ORANG-ORANGNYA" right="7 JULI 2022" sub="MAGELANG — JAKARTA" />
      <Kicker y={186}>KORBAN & KONTEKS</Kicker>
      <Headline y={224} size={58}>Kenali orang-orangnya.</Headline>

      <PhotoPlate
        photo={PHOTOS.yosua} x={60} y={320} w={300} h={380} delay={8} zoomTo={1.04}
        label="FOTO ARSIP — YOSUA"
      />
      <SoftIn at={14} style={{ position: "absolute", left: 390, top: 320, width: 630, height: 380, zIndex: 22 }}>
        <Panel style={{ height: "100%", padding: "26px 28px" }}>
          <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 13, letterSpacing: "0.2em", color: COLOR.gold }}>KARTU IDENTITAS — KORBAN</div>
          <div style={{ marginTop: 14, fontFamily: FONT.serif, fontSize: 44, lineHeight: 1.08, color: COLOR.ivory }}>
            Nofriansyah<br />Yosua Hutabarat
          </div>
          <div style={{ display: "flex", gap: 14, marginTop: 20, alignItems: "center", flexWrap: "wrap" }}>
            <span style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 22, letterSpacing: "0.1em", color: COLOR.gold }}>27 TAHUN</span>
            <span style={{ width: 1, height: 22, background: COLOR.line }} />
            <span style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 16, letterSpacing: "0.14em", color: COLOR.ivory }}>AJUDAN KELUARGA</span>
          </div>
        </Panel>
      </SoftIn>

      {frame <= tPutri + 16 ? (
        <div style={{ position: "absolute", inset: 0, opacity: fadeMap }}>
          <PhotoPlate
            photo={PHOTOS.magelang} x={60} y={736} w={280} h={264} delay={tMagelang} zoomTo={1.03}
            label="ARSIP LOKASI — MAGELANG" note="Alun-alun Magelang, bukan lokasi kejadian."
            footageChapterId="bab-1"
          />
          <SoftIn at={tMagelang} style={{ position: "absolute", left: 368, top: 736, width: 652, height: 264, zIndex: 22 }}>
            <RouteMap at={tMagelang + 6} x={0} y={0} w={652} h={259} />
          </SoftIn>
        </div>
      ) : null}

      <PhotoPlate
        photo={PHOTOS.putri} x={60} y={736} w={300} h={420} delay={tPutri} zoomTo={1.04}
        label="TERDAKWA — PUTRI CANDRAWATHI"
        note="Foto sidang vonis PN Jakarta Selatan. Bukan peristiwa Magelang."
      />
      <SoftIn at={tPutri} style={{ position: "absolute", left: 390, top: 736, width: 630, height: 300, zIndex: 24 }}>
        <Panel style={{ height: "100%", padding: "28px 30px" }}>
          <div style={{ position: "absolute", right: 18, top: -20, fontFamily: FONT.serif, fontSize: 190, lineHeight: 1, color: "rgba(244,240,232,0.07)", pointerEvents: "none" }}>“</div>
          <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 13, letterSpacing: "0.2em", color: COLOR.crimson }}>KLAIM</div>
          <SoftIn at={tKlaim} dy={10}>
            <div style={{ marginTop: 18, fontFamily: FONT.serif, fontSize: 50, lineHeight: 1.12, color: COLOR.ivory }}>
              Putri mengaku Yosua melakukan pelecehan.
            </div>
          </SoftIn>
        </Panel>
      </SoftIn>
      <Stamp
        at={tCourt} x={390} y={1078} rotate={-2} size={22}
        text="TIDAK DAPAT DIBUKTIKAN MENURUT HUKUM"
        sub="PUTUSAN PN JAKARTA SELATAN"
      />
      <SoftIn at={tMagelang} style={{ position: "absolute", left: SAFE.left, top: 1228, width: SAFE.width, zIndex: 22 }}>
        <DateStripRow at={tMagelang} items={[
          { date: "7 JUL 2022", label: "Magelang — rombongan bersiap pulang" },
          { date: "8 JUL 2022", label: "Duren Tiga, Jakarta — kejadian" },
        ]} />
      </SoftIn>
      <Narasi chapter={chapter} dur={dur} />
      <CreditLine left="KOREX — BERKAS 01" right="SUMBER: PUTUSAN 796/PID.B/2022 · FOTO ARSIP BERLISENSI" />
    </Board>
  );
}

/* SCENE 03 — MALAM DI DUREN TIGA */
export function MalamDurenScene({ chapter, index, total }: SceneProps) {
  const dur = chapterFrames(chapter);
  const starts = chunkStarts(chapter.lines, dur);
  const tDakwaan = atWord(starts, chapter.lines, /dakwaan/i);
  const tRuang = atWord(starts, chapter.lines, /ruang tamu/i);
  const tPutusan = atWord(starts, chapter.lines, /Pengadilan kemudian/i);
  const tDinding = atWord(starts, chapter.lines, /dinding|baku tembak/i);
  return (
    <Board>
      <Progress index={index} total={total} dur={dur} />
      <Meta left="MALAM DI DUREN TIGA" right="8 JULI 2022" sub="DUREN TIGA, JAKARTA" />
      <Kicker y={176}>8 JULI 2022 — DUREN TIGA</Kicker>
      <Headline y={214} size={60}>Malam di Duren Tiga.</Headline>

      <PhotoPlate
        photo={PHOTOS.duren} x={SAFE.left} y={306} w={SAFE.width} h={500} delay={6} zoomTo={1.05}
        label="ARSIP LOKASI — KOMPLEKS POLRI DUREN TIGA"
        note="Gerbang kompleks, bukan rumah dinas."
        footageChapterId="bab-2"
      >
        <RoomDiagram at={12} hallAt={tRuang} wallAt={tDinding} x={530} y={58} w={390} h={246} />
      </PhotoPlate>

      <SoftIn at={tDakwaan} style={{ position: "absolute", left: SAFE.left, top: 836, width: SAFE.width, zIndex: 24 }}>
        <Panel style={{ padding: "20px 24px" }}>
          <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 12, letterSpacing: "0.2em", color: COLOR.gold }}>MENURUT DAKWAAN JAKSA</div>
          <div style={{ marginTop: 8, fontFamily: FONT.serif, fontSize: 34, lineHeight: 1.16, color: COLOR.ivory }}>
            Sambo memerintahkan Eliezer menembak Yosua.
          </div>
          <SoftIn at={tRuang} dy={8}>
            <div style={{ marginTop: 10, fontFamily: FONT.serif, fontSize: 30, color: COLOR.ivory }}>
              Yosua meninggal di <span style={{ color: COLOR.gold }}>ruang tamu</span>.
            </div>
          </SoftIn>
        </Panel>
      </SoftIn>

      <SoftIn at={tPutusan} style={{ position: "absolute", left: SAFE.left, top: 1040, width: SAFE.width, zIndex: 24 }}>
        <Panel style={{ padding: "20px 24px" }}>
          <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 12, letterSpacing: "0.2em", color: COLOR.crimson }}>MENURUT PUTUSAN PENGADILAN</div>
          <div style={{ marginTop: 8, fontFamily: FONT.serif, fontSize: 31, lineHeight: 1.2, color: COLOR.ivory }}>
            Pistol milik Yosua ditembakkan ke dinding, sehingga tampak seperti baku tembak.
          </div>
        </Panel>
      </SoftIn>
      <Narasi chapter={chapter} dur={dur} />
      <CreditLine left="KOREX — BERKAS 01" right="SUMBER: PUTUSAN 796/PID.B/2022" />
    </Board>
  );
}

/* SCENE 04 — VERSI RESMI MULAI DIPERTANYAKAN */
export function VersiResmiScene({ chapter, index, total }: SceneProps) {
  const frame = useCurrentFrame();
  const dur = chapterFrames(chapter);
  const starts = chunkStarts(chapter.lines, dur);
  const tDvr = atWord(starts, chapter.lines, /DVR CCTV/i);
  const t9Juli = atWord(starts, chapter.lines, /9 Juli/i);
  const tNamun = atWord(starts, chapter.lines, /Namun/i);
  const shift = interpolate(frame, [tNamun, tNamun + 20], [0, 1], clamp);
  return (
    <Board>
      <Progress index={index} total={total} dur={dur} />
      <Meta left="VERSI RESMI" right="11 JULI 2022" sub="KONFERENSI PERS POLRI" />
      <Kicker y={180}>VERSI AWAL POLISI — 11 JULI 2022</Kicker>
      <Headline y={214} size={54}>Versi resmi mulai dipertanyakan.</Headline>

      <div style={{
        position: "absolute", inset: 0, opacity: 1 - 0.55 * shift,
        transform: `translateX(${-26 * shift}px)`,
      }}>
        <PaperCard x={SAFE.left} y={306} w={SAFE.width} h={412} delay={6}>
          <PaperLabel>VERSI AWAL POLISI — 11 JULI 2022</PaperLabel>
          <div style={{ marginTop: 8, fontFamily: FONT.body, fontWeight: 600, fontSize: 27 }}>Konferensi pers Polri</div>
          <PaperRule />
          {VERSION_CLAIMS.map((r) => (
            <Row key={r.no} n={r.no} text={r.text} at={atWord(starts, chapter.lines, r.cue)} />
          ))}
          <div style={{ marginTop: "auto", fontFamily: FONT.mono, fontSize: 11, letterSpacing: "0.12em", color: "rgba(26,23,18,0.45)" }}>
            VISUALISASI DOKUMEN — FOOTAGE KONFERENSI PERS BELUM TERSEDIA
          </div>
        </PaperCard>
      </div>

      <SoftIn at={tDvr} style={{ position: "absolute", left: SAFE.left, top: 742, width: SAFE.width, zIndex: 24 }}>
        <Panel style={{ padding: "24px 26px", display: "flex", gap: 26, alignItems: "center" }}>
          <div style={{ width: 420, flexShrink: 0, position: "relative", height: 307 }}>
            <CctvDiagram at={tDvr + 4} replaceAt={t9Juli} x={0} y={0} w={420} h={307} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 12, letterSpacing: "0.18em", color: COLOR.crimson }}>
              FAKTA YANG DINYATAKAN DALAM PUTUSAN PENGADILAN
            </div>

            <div style={{ marginTop: 12, fontFamily: FONT.serif, fontSize: 46, lineHeight: 1.06, color: COLOR.ivory }}>
              DVR POS KEAMANAN<br />DIGANTI
            </div>
            <SoftIn at={t9Juli} dy={8}>
              <div style={{ marginTop: 16, fontFamily: FONT.serif, fontSize: 54, color: COLOR.crimson }}>9 JULI 2022</div>
            </SoftIn>
          </div>
        </Panel>
      </SoftIn>
      <SoftIn at={t9Juli} style={{ position: "absolute", left: SAFE.left, top: 1188, width: SAFE.width, zIndex: 22 }}>
        <DateStripRow at={t9Juli} items={[
          { date: "8 JUL 2022", label: "Kejadian di Duren Tiga" },
          { date: "9 JUL 2022", label: "DVR pos keamanan diganti" },
          { date: "11 JUL 2022", label: "Versi awal ke publik" },
        ]} />
      </SoftIn>
      <Narasi chapter={chapter} dur={dur} />
      <CreditLine left="KOREX — BERKAS 01" right="SUMBER: KONFERENSI PERS 11 JULI 2022 · PUTUSAN OBSTRUCTION" />
    </Board>
  );
}

const TIMELINE_GLYPHS: TimelineGlyphKind[] = ["team", "badge", "podium", "exhume", "witness", "change", "megaphone"];

function SmallTimelineNode({ x, y, date, title, detail, glyph, at, current, active, accent = COLOR.gold }: {
  x: number; y: number; date: string; title: string; detail?: string; glyph: TimelineGlyphKind; at: number; current: boolean; active: boolean; accent?: string;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < at) return null;
  const p = spring({ frame: Math.max(0, frame - at), fps, config: { damping: 26, stiffness: 140 } });
  const col = current ? COLOR.crimson : active ? accent : COLOR.slate;
  const beat = current ? Math.sin(frame * 0.2) * 0.5 + 0.5 : 0;
  return (
    <div style={{
      position: "absolute", left: x, top: y, width: 444, display: "flex", gap: 12, alignItems: "flex-start",
      opacity: Math.min(1, p), transform: `translateX(${(1 - Math.min(1, p)) * -14}px)`, zIndex: 18,
    }}>
      <div style={{ width: 68, paddingTop: 7, fontFamily: FONT.mono, fontWeight: 700, fontSize: 15, letterSpacing: "0.04em", color: col }}>{date}</div>
      <div style={{
        width: 34, height: 34, flexShrink: 0, borderRadius: 17,
        border: `1.5px solid ${col}`,
        background: current ? "rgba(216,59,75,0.16)" : active ? "rgba(217,180,74,0.1)" : "rgba(6,8,12,0.72)",
        display: "flex", alignItems: "center", justifyContent: "center",
        boxShadow: current ? `0 0 0 ${5 + beat * 6}px rgba(216,59,75,${0.24 - beat * 0.12})` : active ? "0 0 0 4px rgba(217,180,74,0.12)" : undefined,
      }}>
        <TimelineGlyph kind={glyph} color={col} size={21} />
      </div>
      <div style={{ flex: 1, paddingTop: 2 }}>
        <div style={{ fontFamily: FONT.body, fontWeight: 600, fontSize: current ? 24 : 22, lineHeight: 1.16, color: current ? COLOR.ivory : active ? COLOR.ivory : COLOR.slate }}>
          {title}
        </div>
        {detail ? (
          <div style={{ marginTop: 4, fontFamily: FONT.mono, fontSize: 12, letterSpacing: "0.02em", color: current ? COLOR.gold : COLOR.slate }}>{detail}</div>
        ) : null}
      </div>
    </div>
  );
}

/* SCENE 05 — PENYELIDIKAN BERGERAK, KETERANGAN BERUBAH */
export function PenyelidikanScene({ chapter, index, total }: SceneProps) {
  const frame = useCurrentFrame();
  const dur = chapterFrames(chapter);
  const starts = chunkStarts(chapter.lines, dur);
  const tBalik = atWord(starts, chapter.lines, /Lalu datang titik balik/i);
  const tEliezer = atWord(starts, chapter.lines, /mengubah keterangannya|6 Agustus/i);
  const t9Agu = atWord(starts, chapter.lines, /tidak ada baku tembak/i);
  const items = TIMELINE_05.map((it) => ({ ...it, at: atWord(starts, chapter.lines, it.cue) }));
  let activeIdx = -1;
  items.forEach((it, i) => { if (frame >= it.at) activeIdx = i; });
  const lineTop = 357;
  const lineBottom = 340 + 6 * 142 + 17;
  const pLine = interpolate(frame, [items[0].at, items[items.length - 1].at + 20], [0, Math.max(0, lineBottom - lineTop)], clamp);
  return (
    <Board>
      <Progress index={index} total={total} dur={dur} />
      <Meta left="PENYELIDIKAN BERGERAK" right="12 JUL – 9 AGU 2022" sub="KETERANGAN BERUBAH" />
      <Kicker y={176}>TEKANAN & TITIK BALIK</Kicker>
      <Headline y={210} size={48} maxWidth={960}>Penyelidikan bergerak, keterangan berubah.</Headline>

      <div style={{ position: "absolute", left: 156, top: lineTop, width: 2, height: lineBottom - lineTop, background: "rgba(244,240,232,0.12)", zIndex: 11 }} />
      <div style={{ position: "absolute", left: 156, top: lineTop, width: 2, height: pLine, background: COLOR.gold, opacity: 0.8, zIndex: 12 }} />
      {frame >= items[0].at ? (
        <div style={{
          position: "absolute", left: 150, top: lineTop + pLine - 7, width: 14, height: 14,
          borderRadius: 7, background: COLOR.gold, zIndex: 13,
          boxShadow: "0 0 0 6px rgba(217,180,74,0.18)",
        }} />
      ) : null}
      {items.map((it, i) => (
        <SmallTimelineNode
          key={it.date} x={SAFE.left} y={340 + i * 142} date={it.date} title={it.title} detail={it.detail} glyph={TIMELINE_GLYPHS[i] ?? "badge"}
          at={it.at} active={frame >= it.at} current={i === activeIdx}
        />
      ))}

      <div style={{ position: "absolute", left: 526, top: 344, width: 494, zIndex: 24 }}>
        {frame >= t9Agu ? (
          <SoftIn at={t9Agu} style={{ width: "100%" }}>
            <div style={{ background: COLOR.crimson, padding: "24px 24px 26px", boxShadow: "0 24px 60px rgba(0,0,0,0.5)" }}>
              <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 12, letterSpacing: "0.18em", color: "rgba(244,240,232,0.85)" }}>KAPOLRI — 9 AGUSTUS 2022</div>
              <div style={{ marginTop: 14, fontFamily: FONT.mono, fontWeight: 700, fontSize: 34, lineHeight: 1.14, letterSpacing: "0.02em", color: COLOR.ivory }}>
                TIDAK ADA<br />BAKU TEMBAK
              </div>
              <div style={{ marginTop: 16, fontFamily: FONT.body, fontWeight: 600, fontSize: 22, lineHeight: 1.32, color: COLOR.ivory }}>
                Sambo ditetapkan sebagai tersangka.
              </div>
            </div>
          </SoftIn>
        ) : frame >= tEliezer ? (
          <SoftIn at={tEliezer} style={{ width: "100%" }}>
            <Panel style={{ padding: "24px 24px 26px" }}>
              <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 12, letterSpacing: "0.18em", color: COLOR.crimson }}>6 AGUSTUS 2022 — TITIK BALIK</div>
              <div style={{ marginTop: 14, fontFamily: FONT.serif, fontSize: 42, lineHeight: 1.08, color: COLOR.ivory }}>
                KETERANGAN ELIEZER BERUBAH
              </div>
              <div style={{ marginTop: 16, fontFamily: FONT.body, fontWeight: 600, fontSize: 23, lineHeight: 1.32, color: COLOR.slate }}>
                Ia mengaku diperintah Sambo.
              </div>
            </Panel>
          </SoftIn>
        ) : frame >= tBalik ? (
          <SoftIn at={tBalik} style={{ width: "100%" }}>
            <Panel style={{ padding: "24px 24px 26px" }}>
              <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 12, letterSpacing: "0.18em", color: COLOR.gold }}>TITIK BALIK</div>
              <div style={{ marginTop: 14, fontFamily: FONT.serif, fontSize: 42, lineHeight: 1.08, color: COLOR.ivory }}>
                Satu keterangan berubah.
              </div>
            </Panel>
          </SoftIn>
        ) : (
          <SoftIn at={12} style={{ width: "100%" }}>
            <Panel style={{ padding: "24px 24px 26px" }}>
              <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 12, letterSpacing: "0.18em", color: COLOR.gold }}>TEKANAN & PENYELIDIKAN</div>
              <div style={{ marginTop: 14, fontFamily: FONT.serif, fontSize: 38, lineHeight: 1.1, color: COLOR.ivory }}>
                Kasus dibuka semakin besar.
              </div>
            </Panel>
          </SoftIn>
        )}
      </div>
      <Narasi chapter={chapter} dur={dur} />
      <CreditLine left="KOREX — BERKAS 01" right="SUMBER: KETERANGAN RESMI POLRI · PUTUSAN" />
    </Board>
  );
}

/* SCENE 06 — BUKTI DAN PERSIDANGAN */
export function BuktiSidangScene({ chapter, index, total }: SceneProps) {
  const frame = useCurrentFrame();
  const dur = chapterFrames(chapter);
  const starts = chunkStarts(chapter.lines, dur);
  const tForensik = atWord(starts, chapter.lines, /22 Agustus/i);
  const tSidang = atWord(starts, chapter.lines, /Saat perkara/i);
  const tSambo = atWord(starts, chapter.lines, /Sambo membantah/i);
  const tEliezer = atWord(starts, chapter.lines, /Eliezer bersaksi/i);
  const tVonis = atWord(starts, chapter.lines, /hukuman mati/i);
  const fadeA = interpolate(frame, [tSidang, tSidang + 12], [1, 0], clamp);
  return (
    <Board>
      <Progress index={index} total={total} dur={dur} />
      <Meta left="BUKTI & PERSIDANGAN" right="22 AGU 2022 – 13 FEB 2023" sub="FORENSIK & PUTUSAN" />
      <Kicker y={176}>{frame < tSidang ? "TEMUAN TIM FORENSIK GABUNGAN" : "DUA VERSI & PUTUSAN TINGKAT PERTAMA"}</Kicker>
      <Headline y={210} size={54}>Bukti dan persidangan.</Headline>

      {frame <= tSidang + 14 ? (
        <div style={{ position: "absolute", inset: 0, opacity: frame < tSidang ? 1 : fadeA }}>
          <PaperCard x={SAFE.left} y={306} w={SAFE.width} h={930} delay={8}>
            <PaperLabel>LAPORAN FORENSIK — RINGKASAN</PaperLabel>
            <div style={{ marginTop: 8, fontFamily: FONT.body, fontWeight: 600, fontSize: 28 }}>Tim forensik gabungan · 22 Agustus 2022</div>
            <PaperRule margin="20px 0" />
            <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 18, marginTop: 4 }}>
              <div style={{ flex: 1, display: "flex", gap: 10 }}>
                {FORENSIC_NUMBERS.map((f) => (
                  <BigNum key={f.label} n={f.value} label={f.label} at={atWord(starts, chapter.lines, f.cue)} size={122} />
                ))}
              </div>
              <div style={{ width: 300, height: 364, position: "relative", flexShrink: 0 }}>
                <ForensicDiagram at={tForensik + 8} x={0} y={0} w={300} h={364} />
              </div>
            </div>
            <PaperRule margin="22px 0 6px" />
            <FindingRow text="Hanya luka tembak." at={tForensik} />
            {FORENSIC_NOTES.map((f) => (
              <FindingRow key={f.text} text={f.text} at={atWord(starts, chapter.lines, f.cue)} />
            ))}
            <div style={{ marginTop: "auto", paddingTop: 14, fontFamily: FONT.mono, fontSize: 11, letterSpacing: "0.12em", color: "rgba(26,23,18,0.45)" }}>
              VISUALISASI TEMUAN — BUKAN FOTO JENAZAH
            </div>
          </PaperCard>
        </div>
      ) : null}

      {frame >= tSidang ? (
        <>
          <SoftIn at={tSambo} style={{ position: "absolute", left: SAFE.left, top: 312, width: 460, zIndex: 24 }}>
            <Panel style={{ height: 270, padding: "24px 26px" }}>
              <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 12, letterSpacing: "0.18em", color: COLOR.gold }}>SAMBO MEMBANTAH</div>
              <div style={{ marginTop: 12, fontFamily: FONT.serif, fontSize: 36, lineHeight: 1.14, color: COLOR.ivory }}>
                Membantah memerintahkan pembunuhan.
              </div>
              <div style={{ marginTop: "auto", paddingTop: 14, fontFamily: FONT.mono, fontSize: 12, letterSpacing: "0.06em", color: COLOR.slate }}>
                TESTIMONI TERDAKWA
              </div>
            </Panel>
          </SoftIn>
          <SoftIn at={tEliezer} style={{ position: "absolute", left: 540, top: 312, width: 460, zIndex: 24 }}>
            <Panel style={{ height: 270, padding: "24px 26px" }}>
              <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 12, letterSpacing: "0.18em", color: COLOR.crimson }}>ELIEZER BERSAKSI</div>
              <div style={{ marginTop: 12, fontFamily: FONT.serif, fontSize: 36, lineHeight: 1.14, color: COLOR.ivory }}>
                Perintah itu datang dari Sambo.
              </div>
              <div style={{ marginTop: "auto", paddingTop: 14, fontFamily: FONT.mono, fontSize: 12, letterSpacing: "0.06em", color: COLOR.slate }}>
                TESTIMONI SAKSI
              </div>
            </Panel>
          </SoftIn>
          <SoftIn at={tVonis} style={{ position: "absolute", left: SAFE.left, top: 620, width: SAFE.width, zIndex: 24 }}>
            <PaperCard x={0} y={0} w={SAFE.width} h={480} delay={tVonis}>
              <div style={{ position: "absolute", right: 16, top: 64, width: 280, height: 280, pointerEvents: "none" }}>
                <ScalesOfJustice at={tVonis + 8} x={0} y={0} w={280} h={280} />
              </div>
              <PaperLabel>PUTUSAN TINGKAT PERTAMA — PN JAKARTA SELATAN</PaperLabel>
              <div style={{ marginTop: 14, maxWidth: 600, fontFamily: FONT.serif, fontSize: 90, lineHeight: 0.98, color: COLOR.crimson }}>
                HUKUMAN MATI
              </div>
              <div style={{ marginTop: 12, maxWidth: 600, fontFamily: FONT.mono, fontWeight: 700, fontSize: 22, letterSpacing: "0.1em", color: COLOR.paperInk }}>
                FERDY SAMBO
              </div>
              <div style={{ maxWidth: 600 }}><PaperRule margin="20px 0 14px" /></div>
              <div style={{ maxWidth: 600, fontFamily: FONT.body, fontWeight: 600, fontSize: 24, color: "rgba(26,23,18,0.72)" }}>
                13 Februari 2023 · Putusan 796/Pid.B/2022
              </div>
              <div style={{ marginTop: "auto", fontFamily: FONT.mono, fontSize: 11, letterSpacing: "0.12em", color: "rgba(26,23,18,0.45)" }}>
                VISUALISASI AMAR PUTUSAN — BUKAN SALINAN RESMI
              </div>
            </PaperCard>
          </SoftIn>

        </>
      ) : null}

      <Narasi chapter={chapter} dur={dur} />
      <CreditLine left="KOREX — BERKAS 01" right="SUMBER: PENGUMUMAN FORENSIK 22 AGU 2022 · PUTUSAN PN 796/PID.B/2022" />
    </Board>
  );
}

function VerdictCardRow({ name, term, accent, at, highlight }: {
  name: string; term: string; accent?: "gold" | "crimson" | "ivory"; at: number; highlight?: boolean;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < at) return null;
  const p = spring({ frame: Math.max(0, frame - at), fps, config: { damping: 26, stiffness: 145 } });
  const termColor = accent === "crimson" ? "#F06A78" : accent === "gold" ? COLOR.gold : COLOR.ivory;
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20,
      padding: highlight ? "24px 26px" : "18px 26px",
      marginBottom: highlight ? 16 : 10,
      background: highlight ? "rgba(216,59,75,0.16)" : "rgba(6,8,12,0.78)",
      opacity: Math.min(1, p), transform: `translateX(${(1 - Math.min(1, p)) * -16}px)`,
    }}>
      <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: highlight ? 24 : 20, letterSpacing: "0.1em", color: highlight ? COLOR.ivory : COLOR.slate }}>
        {name}
      </div>
      <div style={{ fontFamily: FONT.serif, fontSize: highlight ? 50 : 40, lineHeight: 1, color: termColor, textAlign: "right" }}>
        {term}
      </div>
    </div>
  );
}

/* SCENE 07a — PUTUSAN AKHIR */
export function PutusanAkhirScene({ chapter, index, total }: SceneProps) {
  const dur = chapterFrames(chapter);
  const starts = chunkStarts(chapter.lines, dur);
  const tKasasi = atWord(starts, chapter.lines, /tingkat kasasi/i);
  const tSambo = atWord(starts, chapter.lines, /seumur hidup/i);
  return (
    <Board>
      <Progress index={index} total={total} dur={dur} />
      <Meta left="PUTUSAN AKHIR" right="8 AGUSTUS 2023" sub="MAHKAMAH AGUNG" />
      <Kicker y={176}>KASASI — MAHKAMAH AGUNG</Kicker>
      <Headline y={210} size={62} maxWidth={660}>Putusan akhir.</Headline>
      <IdCard photo={PHOTOS.sambo} name="Ferdy Sambo" role="TERPIDANA" x={790} y={190} at={tKasasi} />
      <div style={{ position: "absolute", left: 794, top: 492, width: 206, fontFamily: FONT.mono, fontSize: 9, letterSpacing: "0.06em", color: COLOR.slate, zIndex: 26 }}>
        FOTO ARSIP — BUKAN SUASANA MAHKAMAH AGUNG
      </div>
      <div style={{ position: "absolute", left: SAFE.left, top: 330, width: 660, height: 150, zIndex: 22 }}>
        <CassationPath at={tKasasi + 4} x={0} y={0} w={660} h={150} />
      </div>

      <div style={{ position: "absolute", left: SAFE.left, top: 536, width: SAFE.width, zIndex: 24 }}>
        {VERDICT_MA.map((v, i) => (
          <VerdictCardRow
            key={v.name} name={v.name} term={v.term} accent={v.accent} highlight={i === 0}
            at={atWord(starts, chapter.lines, v.cue)}
          />
        ))}
      </div>

      <SoftIn at={tSambo} style={{ position: "absolute", left: SAFE.left, top: 1030, width: SAFE.width, zIndex: 22 }}>
        <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 12, letterSpacing: "0.14em", color: COLOR.slate }}>
          VISUALISASI AMAR PUTUSAN — BUKAN SALINAN RESMI
        </div>
      </SoftIn>
      <SoftIn at={Math.max(60, tKasasi + 30)} style={{ position: "absolute", left: SAFE.left, top: 1152, width: SAFE.width, zIndex: 22 }}>
        <Panel style={{ padding: "22px 26px", display: "flex", gap: 26, alignItems: "center" }}>
          <div style={{ position: "relative", width: 230, height: 184, flexShrink: 0 }}>
            <ScalesOfJustice at={Math.max(60, tKasasi + 30)} x={0} y={0} w={230} h={184} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 12, letterSpacing: "0.2em", color: COLOR.gold }}>DARI TINGKAT PERTAMA KE KASASI</div>
            <div style={{ marginTop: 10, fontFamily: FONT.serif, fontSize: 34, lineHeight: 1.18, color: COLOR.ivory }}>
              Hukuman mati di PN Jakarta Selatan berubah menjadi pidana seumur hidup di Mahkamah Agung.
            </div>
          </div>
        </Panel>
      </SoftIn>

      <Narasi chapter={chapter} dur={dur} />
      <CreditLine left="KOREX — BERKAS 01" right="SUMBER: PUTUSAN MA 813 K/PID/2023 · FOTO ARSIP" />
    </Board>
  );
}

/* SCENE 07b — DAN NAMA YOSUA */
export function NamaYosuaScene({ chapter, index, total }: SceneProps) {
  const frame = useCurrentFrame();
  const dur = chapterFrames(chapter);
  const starts = chunkStarts(chapter.lines, dur);
  const tAkhir = atWord(starts, chapter.lines, /Pada akhirnya/i);
  const tName = atWord(starts, chapter.lines, /Nofriansyah/i);
  const tAge = atWord(starts, chapter.lines, /Usianya/i);
  const fadeNote = interpolate(frame, [tAkhir, tAkhir + 14], [1, 0], clamp);
  const endFade = interpolate(frame, [dur - 32, dur], [0, 1], clamp);
  return (
    <Board tone="deep">
      <Progress index={index} total={total} dur={dur} />
      <Meta left="DAN NAMA YOSUA" right="8 AGUSTUS 2023" sub="SETELAH SEMUA PUTUSAN" />
      <Kicker y={186}>YANG TERSISA</Kicker>

      {frame <= tAkhir + 16 ? (
        <div style={{ position: "absolute", inset: 0, opacity: frame < tAkhir ? 1 : fadeNote }}>
          <SoftIn at={10} style={{ position: "absolute", left: SAFE.left, top: 420, width: SAFE.width, zIndex: 22 }}>
            <Panel style={{ padding: "30px 34px", display: "flex", gap: 28, alignItems: "center" }}>
              <div style={{ position: "relative", width: 220, height: 190, flexShrink: 0 }}>
                <SixPeopleDiagram at={10} x={0} y={0} w={220} h={190} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 12, letterSpacing: "0.2em", color: COLOR.gold }}>CATATAN PERKARA</div>
                <div style={{ marginTop: 12, fontFamily: FONT.serif, fontSize: 36, lineHeight: 1.18, color: COLOR.ivory }}>
                  {HUSBAND_NOTE}
                </div>
              </div>
            </Panel>
          </SoftIn>
        </div>
      ) : null}

      <PhotoPlate
        photo={PHOTOS.yosua} x={210} y={250} w={660} h={640} delay={tAkhir} zoomTo={1.07}
        label="FOTO ARSIP — NOFRIANSYAH YOSUA HUTABARAT" note="Foto resmi."
        footageChapterId="sesudahnya"
      />
      <MemorialFrame at={tAkhir + 10} x={186} y={226} w={708} h={688} />
      <Reveal at={tName} y={916} size={58} maxWidth={960}>
        Nofriansyah Yosua Hutabarat
      </Reveal>
      <SoftIn at={tName + 8} dy={0} style={{ position: "absolute", left: SAFE.left, top: 986, width: 120, height: 2, zIndex: 22 }}>
        <div style={{ width: "100%", height: 2, background: COLOR.gold }} />
      </SoftIn>
      <Reveal at={tAge} y={1002} size={46} color={COLOR.gold} maxWidth={960}>
        27 TAHUN
      </Reveal>
      <div style={{ position: "absolute", inset: 0, background: "#000", opacity: endFade, zIndex: 55, pointerEvents: "none" }} />
      <Narasi chapter={chapter} dur={dur} />
      <CreditLine left="KOREX — BERKAS 01" right="SUMBER: PUTUSAN MA 813 K/PID/2023 · FOTO ARSIP" />
    </Board>
  );
}
