import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { captionChunks, chapterFrames, formatDay, type Chapter } from "../../lib/story";
import type { CaseSeed } from "../../content/types";
import { chunkStarts } from "../../lib/timing";
import type { SceneProps } from "../../content/dossier-types";
import { COLOR, FONT, SAFE } from "./tokens";
import {
  pickVariant, verdictStamp, hashSeed,
  type ArtDirection, type MotifKind, type SceneVariant,
} from "./art-direction";
import { getContentArtDirection as getArtDirection } from "../../content/themes";
import {
  Board, Progress, Meta, Kicker, Headline, Reveal, SoftIn, PhotoPlate, FootagePlate,
  CaptionTrack, Stamp, PaperCard, PaperLabel, PaperRule, CreditLine,
  DateStripRow, atWord, type PremiumPhoto,
} from "./primitives";
import { BarsMotif } from "./graphics";
import { caseKitFor, customDiagramFor } from "../../content/case-diagram-registry";
import type { FootageProps } from "../../content/component-types";

/** Chip entitas lokal: menyala tepat saat cue-nya mulai diucapkan (frame chunk). */
function SyncChips({ chapter, dur, dir, max = 4 }: { chapter: Chapter; dur: number; dir: ArtDirection; max?: number }) {
  const frame = useCurrentFrame();
  const starts = chunkStarts(chapter.lines, dur);
  return (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
      {chapter.cues.slice(0, max).map((cue, i) => {
        const at = cue.fromHeadline ? 18 : (starts[cue.chunkIndex] ?? 18);
        const on = frame >= at;
        const col = dir.accent;
        const label = cue.asset.label.replace(/\s*[—–(].*$/, "").split(/,\s+/)[0].trim() || cue.asset.label;
        return (
          <span key={i} style={{
            fontFamily: FONT.mono, fontWeight: 700, fontSize: 13, letterSpacing: "0.1em", padding: "5px 12px",
            color: on ? "#0A0D12" : dir.muted, background: on ? col : "transparent",
            border: `1.5px solid ${on ? col : "rgba(244,240,232,0.3)"}`,
          }}>{label.toUpperCase().slice(0, 34)}</span>
        );
      })}
      <span style={{ marginLeft: "auto", fontFamily: FONT.mono, fontSize: 12, letterSpacing: "0.16em", color: dir.muted }}>
        {chapter.dateLabel}
      </span>
    </div>
  );
}

/** Angka kunci dari highlight + baris narasi (tanpa tahun kalender) untuk bar data. */
function numbersFrom(chapter: Chapter): Array<{ label: string; value: number; display: string }> {
  const texts = [...(chapter.highlight ?? []), ...chapter.lines];
  const out: Array<{ label: string; value: number; display: string }> = [];
  const seen = new Set<string>();
  for (const t of texts) {
    const re = /(\d{1,3}(?:[.,]\d{3})+(?:,\d+)?|\d+(?:,\d+)?)\s*(tahun|hari|orang|jiwa|korban|juta|miliar|triliun|persen|%|kali|kasus|bulan)?/gi;
    let m: RegExpExecArray | null;
    while ((m = re.exec(t)) && out.length < 4) {
      const raw = m[1];
      const isYear = /^\d{4}$/.test(raw) && Number(raw) >= 1700 && Number(raw) <= 2100 && !m[2];
      if (isYear) continue;
      const value = Number(raw.replace(/\./g, "").replace(",", "."));
      if (!Number.isFinite(value) || value <= 0) continue;
      const display = m[0].trim().slice(0, 18);
      if (seen.has(display)) continue;
      seen.add(display);
      const start = Math.max(0, m.index - 22);
      out.push({ label: t.slice(start, m.index + m[0].length + 8).trim(), value, display });
    }
    if (out.length >= 4) break;
  }
  return out;
}

{}

/**
 * Visual bab ini SELALU diagram bespoke dari folder kontennya sendiri
 * (component/scenes.tsx, terdaftar di case-diagram-registry).
 * Tidak ada fallback generik: konten terisolasi, yang dibagi hanya art.
 * Opsi lama (ink/kind) dipertahankan agar pemanggil lama tidak berubah.
 */
function motifFor(
  c: CaseSeed, chapter: Chapter,
  opts: { w?: number; h?: number; at?: number; ink?: string; accent?: string; danger?: string; kind?: MotifKind; onPaper?: boolean } = {},
): React.ReactNode {
  const dir = getArtDirection(c);
  const dur = chapterFrames(chapter);
  const w = opts.w ?? 300, h = opts.h ?? 180, at = opts.at ?? 16;
  const Custom = caseKitFor(c.slug)?.Diagram ?? customDiagramFor(c.slug, chapter.id);
  if (Custom) return <Custom c={c} chapter={chapter} dur={dur} w={w} h={h} at={at} dir={dir} />;
  return (
    <div style={{
      width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center",
      border: `1.5px dashed ${dir.danger}`, color: dir.danger, fontFamily: FONT.mono,
      fontSize: 13, letterSpacing: "0.14em", textAlign: "center", padding: 16,
    }}>
      DIAGRAM KHUSUS BELUM DIBUAT — {chapter.chapter}
    </div>
  );
}

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Ukuran headline adaptif: headline panjang diturunkan agar tidak menimpa konten di bawahnya (area mulai y≈330). */
function fitHeadlineSize(text: string, base: number): number {
  if (text.length > 48) return Math.round(base * 0.72);
  if (text.length > 34) return Math.round(base * 0.82);
  if (text.length > 26) return Math.round(base * 0.92);
  return base;
}

/**
 * Renderer premium generik per-kasus: identitas visual (palet, backdrop,
 * motif, transisi, kamera) dari art-direction.ts berbasis subGenre+slug;
 * layout per bab dipilih sadar-semantik oleh pickVariant (anti i%3).
 * Foto generik tidak pernah diklaim sebagai peristiwa; plate tanpa foto
 * berlabel ILUSTRASI secara eksplisit.
 */

function lineStartFrames(chapter: Chapter, dur: number): number[] {
  const starts = chunkStarts(chapter.lines, dur);
  let acc = 0;
  return chapter.lines.map((line) => {
    const s = starts[acc] ?? 0;
    acc += captionChunks([line]).length;
    return s;
  });
}

interface PhotoPick { photo: PremiumPhoto; label: string; note?: string }

function pickPhoto(c: CaseSeed, chapter: Chapter, salt: number): PhotoPick | null {
  const cuePhoto = chapter.cues.find((cu) => cu.asset.imageUrl);
  if (cuePhoto) {
    const a = cuePhoto.asset;
    return {
      photo: { src: a.imageUrl!, credit: a.credit, license: a.license, position: a.kind === "tokoh" ? "center 18%" : "center 50%" },
      label: `ARSIP — ${a.label.toUpperCase()}`,
      note: a.caption,
    };
  }
  const all = [...c.cast.map((a) => ({ ...a, kind: "tokoh" as const })), ...c.places.map((a) => ({ ...a, kind: "tempat" as const })), ...c.evidence.map((a) => ({ ...a, kind: "bukti" as const }))].filter((a) => a.imageUrl);
  if (!all.length) return null;
  const a = all[Math.abs(salt) % all.length];
  return {
    photo: { src: a.imageUrl!, credit: a.credit, license: a.license, position: a.kind === "tokoh" ? "center 18%" : "center 50%" },
    label: `ARSIP KONTEKS — ${a.label.toUpperCase()}`,
    note: a.caption,
  };
}

type CaseFootageProps = Omit<FootageProps, "c" | "chapter" | "salt"> & {
  c: CaseSeed;
  chapter: Chapter;
  salt?: number;
};

/** Footage dari modul konten; fallback ke perilaku bersama hanya bila kit belum ada. */
function CaseFootage({ c, chapter, salt = 0, ...rest }: CaseFootageProps) {
  const kit = caseKitFor(c.slug);
  if (kit) {
    const ContentFootage = kit.Footage;
    return <ContentFootage c={c} chapter={chapter} salt={salt} {...rest} />;
  }
  const pick = pickPhoto(c, chapter, salt);
  return (
    <FootagePlate
      {...rest}
      slug={c.slug}
      chapterId={rest.chapterId ?? chapter.id}
      photo={pick?.photo}
      label={pick?.label}
      note={pick?.note}
    />
  );
}

function AbstractPlate({ x, y, w, h, chapter, delay = 8, dir }: { x: number; y: number; w: number; h: number; chapter: Chapter; delay?: number; dir: ArtDirection }) {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [delay, delay + 40], [0, 1], clamp);
  return (
    <SoftIn at={delay} style={{ position: "absolute", left: x, top: y, width: w, height: h, zIndex: 14 }}>
      <div style={{
        height: "100%", background: dir.panel, border: "1px solid rgba(244,240,232,0.24)",
        boxShadow: "0 26px 70px rgba(0,0,0,0.55)", padding: 12, opacity: p,
      }}>
        <div style={{ position: "relative", height: "100%", overflow: "hidden", background: dir.inkDeep, padding: "36px 34px" }}>
          <div style={{ fontFamily: FONT.mono, fontSize: 12, letterSpacing: "0.2em", color: dir.muted }}>ILUSTRASI — FOTO ARSIP BERLISENSI BELUM TERSEDIA</div>
          <div style={{ marginTop: 26, fontFamily: FONT.serif, fontSize: 92, lineHeight: 1, color: dir.ivory }}>
            {chapter.day < 0 ? "−" : ""}{formatDay(Math.abs(chapter.day))}
          </div>
          <div style={{ marginTop: 10, fontFamily: FONT.mono, fontWeight: 700, fontSize: 17, letterSpacing: "0.14em", color: dir.accent }}>
            {chapter.dateLabel}
          </div>
          <div style={{ marginTop: 16, fontFamily: FONT.body, fontWeight: 600, fontSize: 24, lineHeight: 1.3, color: "rgba(244,240,232,0.78)" }}>
            {chapter.headline}
          </div>
        </div>
      </div>
    </SoftIn>
  );
}

function LineRows({ chapter, starts, lines, style, dark = true, size = 30, accent = COLOR.gold }: {
  chapter: Chapter; starts: number[]; lines?: string[]; style?: React.CSSProperties; dark?: boolean; size?: number; accent?: string;
}) {
  const rows = lines ?? chapter.lines;
  return (
    <div style={style}>
      {rows.map((line, i) => (
        <SoftIn key={i} at={Math.max(14, starts[i] ?? i * 40)} dy={10} style={{ marginTop: i === 0 ? 0 : 26 }}>
          <div style={{ display: "flex", gap: 16, alignItems: "baseline" }}>
            <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 17, color: dark ? accent : "rgba(26,23,18,0.45)" }}>
              {String(i + 1).padStart(2, "0")}
            </div>
            <div style={{
              fontFamily: FONT.body, fontWeight: 600, fontSize: size, lineHeight: 1.3,
              color: dark ? COLOR.ivory : COLOR.paperInk,
            }}>{line}</div>
          </div>
        </SoftIn>
      ))}
    </div>
  );
}

function sourceCredit(c: CaseSeed): string {
  const pubs = [...new Set(c.sources.slice(0, 2).map((s) => s.publisher.toUpperCase()))];
  return `SUMBER: ${pubs.join(", ")}`;
}

function stripLabel(s: string): string {
  return s.replace(/^BAB\s*[???-]\s*/i, "").trim().split(/\s+/).map((w) => {
    if (w.length <= 4 && w === w.toUpperCase()) return w;
    return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
  }).join(" ");
}

/** Poin visual ringkas per bab (bila ada) agar layar tidak penuh paragraf yang sama dengan subtitle. */
function visualRows(c: CaseSeed, chapter: Chapter, ls: number[]): { lines: string[]; starts: number[] } {
  const kp = caseKitFor(c.slug)?.keyPoints?.[chapter.id];
  if (kp?.length) return { lines: kp, starts: kp.map((_, i) => 8 + i * 16) };
  return { lines: chapter.lines, starts: ls };
}

function milestoneStripItems(c: CaseSeed, activeIdx: number) {
  const ms = c.premiumChapters ?? c.milestones;
  const picks: Array<{ idx: number; date: string; label: string; order: number }> = [];
  const norm = (v: string) => v.toLowerCase().replace(/\s+/g, " ").trim();
  const add = (idx: number, date: string, label: string) => {
    const d = (date ?? "").trim();
    if (!d || picks.some((p) => norm(p.date) === norm(d))) return;
    if (idx >= 0 && picks.some((p) => p.idx === idx)) return;
    picks.push({ idx, date: d, label, order: idx < 0 ? ms.length : idx });
  };
  add(0, ms[0].dateLabel, stripLabel(ms[0].chapter));
  add(ms.length - 1, ms[ms.length - 1].dateLabel, stripLabel(ms[ms.length - 1].chapter));
  add(-1, c.verdict.dateLabel ?? "", stripLabel(verdictStamp(c)));
  for (const i of [activeIdx, Math.floor((ms.length - 1) / 2), ms.length - 2, 1, ms.length - 3]) {
    if (picks.length >= 4) break;
    if (i >= 0 && i < ms.length) add(i, ms[i].dateLabel, stripLabel(ms[i].chapter));
  }
  picks.sort((a, b) => a.order - b.order);
  const picked = picks.slice(0, 4);
  return { picks: picked, activePos: picked.findIndex((p) => p.idx === activeIdx) };
}

/** Chrome bersama per adegan: board profil + progress + meta + caption + kredit. */
function Chrome({ c, dir, chapter, index, total, dur, left, right, sub, tone }: {
  c: CaseSeed; dir: ArtDirection; chapter: Chapter; index: number; total: number; dur: number;
  left: string; right: string; sub: string; tone?: "ink" | "deep";
}) {
  const kit = caseKitFor(c.slug);
  const ContentNarasi = kit?.Narasi;
  return (
    <>
      <Board tone={tone} art={dir} />
      <Progress index={index} total={total} dur={dur} accent={dir.accent} />
      <Meta left={left} right={right} sub={sub} accent={dir.accent} />
      {ContentNarasi ? (
        <ContentNarasi c={c} chapter={chapter} dur={dur} dir={dir} />
      ) : (
        <CaptionTrack chapter={chapter} dur={dur} accent={dir.accent} />
      )}
      <CreditLine left={left} right={sourceCredit(c)} />
    </>
  );
}

/* ---------------- prolog ---------------- */
function makeHookScene(c: CaseSeed) {
  return function HookScene({ chapter, index, total }: SceneProps) {
    const dir = getArtDirection(c);
    const dur = chapterFrames(chapter);
    const starts = chunkStarts(chapter.lines, dur);
    const sentences = chapter.lines[0].match(/[^.!?]+[.!?]?/g)?.map((s) => s.trim()).filter(Boolean) ?? [chapter.lines[0]];
    const s1 = sentences[0] ?? "";
    const sLast = sentences.length > 1 ? sentences[sentences.length - 1] : "";
    const { picks } = milestoneStripItems(c, -1);
    return (
      <>
        <Chrome c={c} dir={dir} chapter={chapter} index={index} total={total} dur={dur}
          left={c.title.split("—")[0].trim().toUpperCase().slice(0, 28)} right={c.yearLabel} sub={c.subtitle} />
        <CaseFootage
          c={c} chapter={chapter} salt={0} chapterId="prolog" x={SAFE.left} y={140} w={SAFE.width} h={470}
          title="PROLOG" description={chapter.dateLabel}
          accent={dir.accent} panelColor={dir.panel} zoomTo={dir.zoomTo} pan={dir.camera === "pan"}
        />
        <Kicker y={652} color={dir.accent}>PROLOG</Kicker>
        <div style={{ position: "absolute", left: SAFE.left, top: 692, width: SAFE.width, zIndex: 22 }}>
          <Reveal at={4} y={0} size={52} maxWidth={950} flow>{s1}</Reveal>
          {sLast && sLast !== s1 ? (
            <div style={{ marginTop: 38 }}>
              <Reveal at={Math.round(dur * 0.45)} y={0} size={sLast.length > 90 ? 40 : 52} color={dir.accent} maxWidth={950} flow>{sLast}</Reveal>
            </div>
          ) : null}
        </div>
        <SoftIn at={Math.round(dur * 0.3)} style={{ position: "absolute", left: SAFE.left, top: 1180, width: SAFE.width, zIndex: 22 }}>
          <DateStripRow at={Math.round(dur * 0.3)} items={picks.map((p) => ({ date: p.date, label: p.label }))} accent={dir.accent} danger={dir.danger} />
        </SoftIn>
      </>
    );
  };
}

/* ---------------- varian A: foto + panel ---------------- */
function makePhotoPanelScene(c: CaseSeed, chronoIdx: number) {
  return function PhotoPanelScene({ chapter, index, total }: SceneProps) {
    const dir = getArtDirection(c);
    const dur = chapterFrames(chapter);
    const rows = visualRows(c, chapter, lineStartFrames(chapter, dur));
    return (
      <>
        <Chrome c={c} dir={dir} chapter={chapter} index={index} total={total} dur={dur}
          left={chapter.chapter} right={chapter.dateLabel} sub={chapter.chapter} />
        <Kicker y={186} color={dir.accent}>{chapter.chapter}</Kicker>
        <Headline y={224} size={fitHeadlineSize(chapter.headline, 58)} family={dir.headline}>{chapter.headline}</Headline>
        <CaseFootage
          c={c} chapter={chapter} salt={chronoIdx} chapterId={chapter.id} x={SAFE.left} y={330} w={450} h={680} delay={10}
          title={chapter.headline} description={chapter.dateLabel}
          accent={dir.accent} panelColor={dir.panel} zoomTo={dir.zoomTo} pan={dir.camera === "pan"}
        />
        <SoftIn at={18} style={{ position: "absolute", left: 540, top: 330, width: 480, height: 680, zIndex: 22 }}>
          <div style={{ position: "relative", height: "100%", overflow: "hidden", background: `${dir.panel}E6`, boxShadow: "0 20px 50px rgba(0,0,0,0.45)", padding: "28px 30px", borderTop: `4px solid ${dir.accent}` }}>
            <div style={{ position: "absolute", right: 14, bottom: 14, opacity: 0.5, pointerEvents: "none" }}>
              {motifFor(c, chapter, { w: 280, h: 166, at: 44 })}
            </div>
            <div style={{ position: "relative", zIndex: 2 }}>
              <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 12, letterSpacing: "0.2em", color: dir.accent }}>
                {chapter.dateLabel}
              </div>
              <LineRows chapter={chapter} lines={rows.lines} starts={rows.starts} style={{ marginTop: 22 }} accent={dir.accent} />
            </div>
          </div>
        </SoftIn>
      </>
    );
  };
}

/* ---------------- varian B: dokumen ---------------- */
function makeDocumentScene(c: CaseSeed, chronoIdx: number) {
  return function DocumentScene({ chapter, index, total }: SceneProps) {
    const dir = getArtDirection(c);
    const dur = chapterFrames(chapter);
    const starts = chunkStarts(chapter.lines, dur);
    const ls = lineStartFrames(chapter, dur);
    const rows = visualRows(c, chapter, ls);
    const { picks, activePos } = milestoneStripItems(c, chronoIdx);
    return (
      <>
        <Chrome c={c} dir={dir} chapter={chapter} index={index} total={total} dur={dur}
          left={chapter.chapter} right={chapter.dateLabel} sub={chapter.chapter} />
        <Kicker y={186} color={dir.accent}>{chapter.chapter}</Kicker>
        <Headline y={224} size={fitHeadlineSize(chapter.headline, 58)} family={dir.headline}>{chapter.headline}</Headline>
        <PaperCard y={330} h={560} delay={8} paper={dir.paper} paperInk={dir.paperInk}>
          <PaperLabel>VISUALISASI RINGKASAN — BUKAN SALINAN DOKUMEN</PaperLabel>
          <div style={{ marginTop: 8, fontFamily: FONT.mono, fontSize: 15, letterSpacing: "0.04em", color: "rgba(26,23,18,0.58)" }}>
            {chapter.dateLabel}
          </div>
          <PaperRule />
          <div style={{ position: "absolute", right: 24, bottom: 86, opacity: 0.85, pointerEvents: "none" }}>
            {motifFor(c, chapter, { w: 270, h: 162, at: 40, danger: dir.danger, onPaper: true })}
          </div>
          <div style={{ position: "absolute", right: 30, bottom: 64, fontFamily: FONT.serif, fontSize: 150, lineHeight: 1, color: "rgba(26,23,18,0.07)", pointerEvents: "none" }}>
            {chapter.day < 0 ? `−${formatDay(Math.abs(chapter.day))}` : formatDay(chapter.day)}
          </div>
          <LineRows chapter={chapter} lines={rows.lines} starts={rows.starts} dark={false} size={33} accent={dir.danger} />
          <div style={{ marginTop: "auto", paddingTop: 14, fontFamily: FONT.mono, fontSize: 11, letterSpacing: "0.12em", color: "rgba(26,23,18,0.45)" }}>
            SUMBER LENGKAP DI BAB SUMBER &amp; RISET
          </div>
        </PaperCard>
        <Stamp
          text={(chapter.highlight?.[0] ?? chapter.chapter).toUpperCase().slice(0, 42)}
          at={ls[ls.length - 1] ?? 60} x={560} y={856} rotate={-2} size={22} color={dir.danger}
        />
        <SoftIn at={60} style={{ position: "absolute", left: SAFE.left, top: 960, width: SAFE.width, zIndex: 20 }}>
          <DateStripRow at={60} items={picks.map((p) => ({ date: p.date, label: p.label }))} activeIndex={activePos} accent={dir.accent} danger={dir.danger} />
        </SoftIn>
        <CaseFootage
          c={c} chapter={chapter} salt={chronoIdx} x={SAFE.left} y={1150} w={SAFE.width} h={300} delay={30}
          title={chapter.headline} description={chapter.dateLabel}
          accent={dir.accent} panelColor={dir.panel} zoomTo={dir.zoomTo} pan={dir.camera === "pan"}
        />
      </>
    );
  };
}

/* ---------------- varian C: tanggal besar + timeline baris ---------------- */
function makeTimelineScene(c: CaseSeed, chronoIdx: number) {
  return function TimelineScene({ chapter, index, total }: SceneProps) {
    const dir = getArtDirection(c);
    const frame = useCurrentFrame();
    const dur = chapterFrames(chapter);
    const ls = lineStartFrames(chapter, dur);
    const rows = visualRows(c, chapter, ls);
    const lineP = interpolate(frame, [20, Math.max(60, dur - 60)], [0, 1], clamp);
    return (
      <>
        <Chrome c={c} dir={dir} chapter={chapter} index={index} total={total} dur={dur}
          left={chapter.chapter} right={chapter.dateLabel} sub={chapter.chapter} />
        <Kicker y={186} color={dir.accent}>{chapter.chapter}</Kicker>
        <Headline y={224} size={fitHeadlineSize(chapter.headline, 58)} family={dir.headline}>{chapter.headline}</Headline>
        <SoftIn at={14} style={{ position: "absolute", left: SAFE.left, top: 340, width: 360, zIndex: 22 }}>
          <div style={{
            fontFamily: FONT.serif,
            fontSize: (() => {
              const s = chapter.day < 0 ? `−${formatDay(Math.abs(chapter.day))}` : formatDay(chapter.day);
              return s.length >= 6 ? 88 : s.length >= 5 ? 108 : s.length >= 4 ? 128 : 170;
            })(),
            lineHeight: 0.95,
            color: dir.accent,
            whiteSpace: "nowrap",
          }}>
            {chapter.day < 0 ? `−${formatDay(Math.abs(chapter.day))}` : formatDay(chapter.day)}
          </div>
          <div style={{ marginTop: 12, fontFamily: FONT.mono, fontWeight: 700, fontSize: 15, letterSpacing: "0.16em", color: dir.muted }}>
            HARI KE-N · {c.dayCounterLabel.replace("HARI KE-N SEJAK ", "SEJAK ")}
          </div>
          <div style={{ marginTop: 18, fontFamily: FONT.body, fontWeight: 600, fontSize: 27, lineHeight: 1.3, color: dir.ivory }}>
            {chapter.dateLabel}
          </div>
        </SoftIn>
        <CaseFootage
          c={c} chapter={chapter} salt={chronoIdx} x={SAFE.left} y={620} w={360} h={420} delay={36}
          title={chapter.headline} description={chapter.dateLabel}
          accent={dir.accent} panelColor={dir.panel} zoomTo={dir.zoomTo} pan={dir.camera === "pan"}
        />
        <div style={{ position: "absolute", left: 462, top: 360, width: 2, height: 720, background: "rgba(244,240,232,0.14)", zIndex: 15 }} />
        <div style={{ position: "absolute", left: 462, top: 360, width: 2, height: 720 * lineP, background: dir.accent, zIndex: 16 }} />
        <div style={{ position: "absolute", right: 54, top: 790, opacity: 0.94, pointerEvents: "none", zIndex: 14 }}>
          {motifFor(c, chapter, { w: 500, h: 280, at: 44 })}
        </div>
        <div style={{ position: "absolute", left: 500, top: 340, width: 520, zIndex: 22 }}>
          {rows.lines.map((line, i) => (
            <SoftIn key={i} at={Math.max(20, rows.starts[i] ?? i * 40)} style={{ marginTop: i === 0 ? 0 : 64 }}>
              <div style={{ position: "relative" }}>
                <div style={{ position: "absolute", left: -46, top: 12, width: 12, height: 12, background: dir.inkDeep, border: `2px solid ${dir.accent}` }} />
                <div style={{ fontFamily: FONT.body, fontWeight: 600, fontSize: 31, lineHeight: 1.3, color: dir.ivory }}>{line}</div>
              </div>
            </SoftIn>
          ))}
        </div>
        <SoftIn at={80} style={{ position: "absolute", left: SAFE.left, top: 1180, width: SAFE.width, zIndex: 20 }}>
          <DateStripRow at={80} items={milestoneStripItems(c, chronoIdx).picks.map((p) => ({ date: p.date, label: p.label }))} activeIndex={milestoneStripItems(c, chronoIdx).activePos} accent={dir.accent} danger={dir.danger} />
        </SoftIn>
      </>
    );
  };
}

/* ---------------- varian D: MOTIF HERO (SVG besar sebagai bintang adegan) ---------------- */
function makeHeroMotifScene(c: CaseSeed, chronoIdx: number) {
  return function HeroMotifScene({ chapter, index, total }: SceneProps) {
    const dir = getArtDirection(c);
    const dur = chapterFrames(chapter);
    const ls = lineStartFrames(chapter, dur);
    const rows = visualRows(c, chapter, ls);
    const { picks, activePos } = milestoneStripItems(c, chronoIdx);
    const kit = caseKitFor(c.slug);
    const feature = Boolean(kit?.keyPoints?.[chapter.id]?.length);
    // Kombinasi footage x ilustrasi per bab (bukan satu template untuk semua):
    // embed = footage di dalam SVG; band = foto landscape di atas, ilustrasi di bawah;
    // portrait = pelat foto tinggi di samping; strip = ilustrasi penuh + strip foto menimpa.
    const FEATURE_MODE: Record<string, "embed" | "band" | "strip" | "portrait"> = {
      "timah-harvey-moeis:bab-1": "embed",
      "timah-harvey-moeis:bab-2": "embed",
      "timah-harvey-moeis:bab-3": "band",
      "timah-harvey-moeis:bab-4": "strip",
      "timah-harvey-moeis:bab-5": "portrait",
      "duta-palma-surya-darmadi:bab-1": "embed",
      "duta-palma-surya-darmadi:bab-2": "band",
      "duta-palma-surya-darmadi:bab-3": "embed",
      "duta-palma-surya-darmadi:bab-4": "strip",
      "duta-palma-surya-darmadi:bab-5": "band",
      "bts-4g-johnny-plate:bab-1": "embed",
      "bts-4g-johnny-plate:bab-2": "portrait",
      "bts-4g-johnny-plate:bab-3": "band",
      "bts-4g-johnny-plate:bab-4": "strip",
      "bts-4g-johnny-plate:bab-5": "band",
      "great-blue-hole:bab-1": "embed",
      "great-blue-hole:bab-2": "strip",
      "great-blue-hole:bab-3": "band",
      "great-blue-hole:bab-4": "band",
      "pohon-tertua-dunia:bab-1": "band",
      "pohon-tertua-dunia:bab-2": "embed",
      "pohon-tertua-dunia:bab-3": "strip",
      "pohon-tertua-dunia:bab-4": "band",
      "danau-baikal:bab-1": "embed",
      "danau-baikal:bab-2": "strip",
      "danau-baikal:bab-3": "band",
      "danau-baikal:bab-4": "embed",
      "qr-code:bab-1": "band",
      "qr-code:bab-2": "embed",
      "qr-code:bab-3": "strip",
      "qr-code:bab-4": "embed",
      "gps-jam-angkasa:bab-1": "embed",
      "gps-jam-angkasa:bab-2": "strip",
      "gps-jam-angkasa:bab-3": "band",
      "gps-jam-angkasa:bab-4": "embed",
      "cara-kerja-cd:bab-1": "embed",
      "cara-kerja-cd:bab-2": "band",
      "cara-kerja-cd:bab-3": "strip",
      "cara-kerja-cd:bab-4": "embed",
    };
    const mode = FEATURE_MODE[`${c.slug}:${chapter.id}`] ?? "band";
    return (
      <>
        <Chrome c={c} dir={dir} chapter={chapter} index={index} total={total} dur={dur}
          left={chapter.chapter} right={chapter.dateLabel} sub={chapter.chapter} />
        <Kicker y={186} color={dir.accent}>{chapter.chapter}</Kicker>
        <Headline y={224} size={fitHeadlineSize(chapter.headline, 56)} family={dir.headline}>{chapter.headline}</Headline>
        <SoftIn at={16} style={{ position: "absolute", left: SAFE.left, top: feature ? 330 : 340, width: SAFE.width, height: feature ? 720 : 560, zIndex: 14 }}>
          <div style={{
            position: "relative", height: "100%", background: `${dir.panel}F2`,
            border: "1px solid rgba(244,240,232,0.24)", borderTop: `5px solid ${dir.accent}`,
            boxShadow: "0 26px 70px rgba(0,0,0,0.55)", padding: feature ? "12px 12px" : "26px 30px",
          }}>
            {!feature ? (
              <>
                <div style={{ marginBottom: 14 }}>
                  <SyncChips chapter={chapter} dur={dur} dir={dir} max={4} />
                </div>
                <div style={{ height: 430 }}>
                  {motifFor(c, chapter, { w: SAFE.width - 60, h: 430, at: 30 })}
                </div>
              </>
            ) : mode === "embed" ? (
              <div>
                {motifFor(c, chapter, { w: SAFE.width - 24, h: 696, at: 30 })}
              </div>
            ) : mode === "portrait" ? (
              <>
                <CaseFootage
                  c={c} chapter={chapter} salt={chronoIdx} chapterId={chapter.id} x={0} y={0} w={284} h={640} delay={6}
                  title={chapter.headline} description={chapter.dateLabel}
                  accent={dir.accent} panelColor={dir.panel} zoomTo={dir.zoomTo} pan={dir.camera === "pan"}
                />
                <div style={{ position: "absolute", left: 308, top: 80, width: 616, height: 520 }}>
                  {motifFor(c, chapter, { w: 616, h: 520, at: 44 })}
                </div>
              </>
            ) : mode === "band" ? (
              <>
                <CaseFootage
                  c={c} chapter={chapter} salt={chronoIdx} chapterId={chapter.id} x={0} y={0} w={SAFE.width - 24} h={300} delay={6}
                  title={chapter.headline} description={chapter.dateLabel}
                  accent={dir.accent} panelColor={dir.panel} zoomTo={dir.zoomTo} pan={dir.camera === "pan"}
                />
                <SoftIn at={34} style={{ position: "absolute", left: 18, right: 18, top: 318, height: 390, zIndex: 20 }}>
                  <div style={{
                    position: "relative", height: "100%", background: `${dir.panel}F2`,
                    border: "1px solid rgba(244,240,232,0.24)", borderTop: `5px solid ${dir.accent}`,
                    boxShadow: "0 22px 60px rgba(0,0,0,0.55)", padding: 10,
                  }}>
                    {motifFor(c, chapter, { w: SAFE.width - 68, h: 360, at: 48 })}
                  </div>
                </SoftIn>
              </>
            ) : (
              <>
                <div style={{ height: 520 }}>
                  {motifFor(c, chapter, { w: SAFE.width - 24, h: 520, at: 30 })}
                </div>
                <CaseFootage
                  c={c} chapter={chapter} salt={chronoIdx} chapterId={chapter.id} x={430} y={452} w={494} h={210} delay={48}
                  title={chapter.headline} description={chapter.dateLabel}
                  accent={dir.accent} panelColor={dir.panel} zoomTo={dir.zoomTo} pan={dir.camera === "pan"}
                />
              </>
            )}
          </div>
        </SoftIn>
        {feature ? (
          <div style={{ position: "absolute", left: SAFE.left, top: 1080, width: SAFE.width, zIndex: 22 }}>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12 }}>
              {rows.lines.map((line, i) => (
                <SoftIn key={i} at={Math.max(24, rows.starts[i] ?? i * 40)}>
                  <span style={{
                    display: "inline-block", fontFamily: FONT.mono, fontWeight: 700, fontSize: 22, letterSpacing: "0.06em",
                    color: dir.ivory, border: "1.5px solid rgba(244,240,232,0.35)", borderTop: `3px solid ${dir.accent}`,
                    padding: "9px 14px", background: "rgba(6,8,12,0.45)",
                  }}>{line.toUpperCase()}</span>
                </SoftIn>
              ))}
            </div>
          </div>
        ) : (
          <div style={{ position: "absolute", left: SAFE.left, top: 940, width: SAFE.width, zIndex: 22 }}>
            <LineRows chapter={chapter} lines={rows.lines} starts={rows.starts} size={31} accent={dir.accent} />
          </div>
        )}
        <SoftIn at={90} style={{ position: "absolute", left: SAFE.left, top: feature ? 1200 : 1260, width: SAFE.width, zIndex: 20 }}>
          <DateStripRow at={90} items={picks.map((p) => ({ date: p.date, label: p.label }))} activeIndex={activePos} accent={dir.accent} danger={dir.danger} />
        </SoftIn>
      </>
    );
  };
}

/* ---------------- varian E: SPLIT (motif vs narasi, sisi ter-seed) ---------------- */
function makeSplitScene(c: CaseSeed, chronoIdx: number) {
  return function SplitScene({ chapter, index, total }: SceneProps) {
    const dir = getArtDirection(c);
    const dur = chapterFrames(chapter);
    const ls = lineStartFrames(chapter, dur);
    const rows = visualRows(c, chapter, ls);
    const { picks, activePos } = milestoneStripItems(c, chronoIdx);
    const mirror = hashSeed(`${c.slug}:${chapter.id}:split`) % 2 === 1;
    // FootagePlate absolute-positioned: bungkus kolom visual dalam kotak relatif setinggi motif+foto.
    const visualStack = (
      <div key="visual" style={{ position: "relative", width: 468, height: 680 }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 468, height: 330, background: `${dir.panel}F2`, border: "1px solid rgba(244,240,232,0.24)", borderTop: `5px solid ${dir.danger}`, padding: "16px 18px", boxShadow: "0 20px 50px rgba(0,0,0,0.45)" }}>
          {motifFor(c, chapter, { w: 432, h: 296, at: 26 })}
        </div>
        <CaseFootage
          c={c} chapter={chapter} salt={chronoIdx} chapterId={chapter.id} x={0} y={350} w={468} h={330} delay={34}
          title={chapter.headline} description={chapter.dateLabel}
          accent={dir.accent} panelColor={dir.panel} zoomTo={dir.zoomTo} pan={dir.camera === "pan"}
        />
      </div>
    );
    const textCol = (
      <div key="text" style={{ width: 468, paddingTop: 6 }}>
        <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 13, letterSpacing: "0.2em", color: dir.accent, marginBottom: 18 }}>
          {chapter.dateLabel}
        </div>
        <LineRows chapter={chapter} lines={rows.lines} starts={rows.starts} size={30} accent={dir.accent} />
        <div style={{ marginTop: 30, opacity: 0.9 }}>
          <BarsMotif at={70} w={468} h={170} ink={dir.accent} accent={dir.ivory} danger={dir.danger} bars={numbersFrom(chapter)} />
        </div>
      </div>
    );
    return (
      <>
        <Chrome c={c} dir={dir} chapter={chapter} index={index} total={total} dur={dur}
          left={chapter.chapter} right={chapter.dateLabel} sub={chapter.chapter} />
        <Kicker y={186} color={dir.accent}>{chapter.chapter}</Kicker>
        <Headline y={224} size={fitHeadlineSize(chapter.headline, 54)} family={dir.headline}>{chapter.headline}</Headline>
        <div style={{
          position: "absolute", left: SAFE.left, top: 340, width: SAFE.width, zIndex: 20,
          display: "flex", justifyContent: "space-between", gap: 24,
        }}>
          {mirror ? [textCol, visualStack] : [visualStack, textCol]}
        </div>
        <SoftIn at={90} style={{ position: "absolute", left: SAFE.left, top: 1120, width: SAFE.width, zIndex: 20 }}>
          <DateStripRow at={90} items={picks.map((p) => ({ date: p.date, label: p.label }))} activeIndex={activePos} accent={dir.accent} danger={dir.danger} />
        </SoftIn>
      </>
    );
  };
}

/* ---------------- vonis (stempel jujur status hukum) ---------------- */
function makeVerdictScene(c: CaseSeed) {
  return function PremiumVerdictScene({ chapter, index, total }: SceneProps) {
    const dir = getArtDirection(c);
    const dur = chapterFrames(chapter);
    const ls = lineStartFrames(chapter, dur);
    const rows = visualRows(c, chapter, ls);
    const stampText = verdictStamp(c);
    const unsolved = c.status === "belum-terpecahkan";
    const kit = caseKitFor(c.slug);
    const featureDiagram = Boolean(kit?.Diagram && kit?.keyPoints?.[chapter.id]?.length);
    const strip = (
      <DateStripRow at={70} items={[
        { date: (c.premiumChapters ?? c.milestones)[0]?.dateLabel ?? c.eraStart, label: "Awal perkara" },
        { date: chapter.dateLabel, label: stripLabel(stampText) },
        { date: c.aftermath.dateLabel ?? "", label: "Sesudahnya" },
      ].filter((i) => i.date)} activeIndex={1} accent={dir.accent} danger={dir.danger} />
    );
    return (
      <>
        <Chrome c={c} dir={dir} chapter={chapter} index={index} total={total} dur={dur} tone="deep"
          left={stampText} right={chapter.dateLabel} sub={stampText} />
        <Kicker y={186} color={dir.accent}>{stampText}</Kicker>
        <Headline y={224} size={fitHeadlineSize(chapter.headline, 60)} family={dir.headline}>{chapter.headline}</Headline>
        <PaperCard y={330} h={560} delay={8} paper={dir.paper} paperInk={dir.paperInk}>
          <PaperLabel>{unsolved ? "VISUALISASI STATUS KASUS — BUKAN PUTUSAN" : "VISUALISASI AMAR PUTUSAN — BUKAN SALINAN RESMI"}</PaperLabel>
          <div style={{ marginTop: 8, fontFamily: FONT.mono, fontSize: 15, letterSpacing: "0.04em", color: "rgba(26,23,18,0.58)" }}>
            {chapter.dateLabel}
          </div>
          <PaperRule />
          {!featureDiagram ? (
            <div style={{ position: "absolute", right: 24, bottom: 86, opacity: 0.85, pointerEvents: "none" }}>
              {motifFor(c, chapter, { w: 270, h: 162, at: 40, danger: dir.danger, onPaper: true, kind: unsolved ? "cipher" : undefined })}
            </div>
          ) : null}
          <div style={{ position: "absolute", right: 30, bottom: 64, fontFamily: FONT.serif, fontSize: 150, lineHeight: 1, color: "rgba(26,23,18,0.07)", pointerEvents: "none" }}>
            {chapter.day < 0 ? `−${formatDay(Math.abs(chapter.day))}` : formatDay(chapter.day)}
          </div>
          <LineRows chapter={chapter} lines={rows.lines} starts={rows.starts} dark={false} size={33} accent={dir.danger} />
          <div style={{ marginTop: "auto", paddingTop: 14, fontFamily: FONT.mono, fontSize: 11, letterSpacing: "0.12em", color: "rgba(26,23,18,0.45)" }}>
            STATUS HUKUM LENGKAP DI BAB SUMBER &amp; RISET
          </div>
        </PaperCard>
        <Stamp text={stampText} sub={chapter.dateLabel.toUpperCase().slice(0, 40)} at={ls[1] ?? 80} x={600} y={856} rotate={-3} size={26} color={dir.danger} />
        {featureDiagram ? (
          <>
            <SoftIn at={70} style={{ position: "absolute", left: SAFE.left, top: 966, width: SAFE.width, zIndex: 20 }}>
              {strip}
            </SoftIn>
            <SoftIn at={96} style={{ position: "absolute", left: SAFE.left, top: 1080, width: SAFE.width, height: 410, zIndex: 14 }}>
              <div style={{
                position: "relative", height: "100%", boxSizing: "border-box", background: `${dir.panel}F2`,
                border: "1px solid rgba(244,240,232,0.24)", borderTop: `4px solid ${dir.accent}`,
                boxShadow: "0 22px 60px rgba(0,0,0,0.5)", padding: 8,
              }}>
                {motifFor(c, chapter, { w: SAFE.width - 20, h: 388, at: 100 })}
              </div>
            </SoftIn>
          </>
        ) : (
          <>
            <SoftIn at={70} style={{ position: "absolute", left: SAFE.left, top: 970, width: SAFE.width, zIndex: 20 }}>
              {strip}
            </SoftIn>
            <CaseFootage
              c={c} chapter={chapter} salt={0} chapterId="vonis" x={SAFE.left} y={1150} w={SAFE.width} h={300} delay={40}
              title={chapter.headline} description={chapter.dateLabel}
              accent={dir.accent} panelColor={dir.panel} zoomTo={dir.zoomTo} pan={dir.camera === "pan"}
            />
          </>
        )}
      </>
    );
  };
}

/* ---------------- sesudahnya ---------------- */
function makeAftermathScene(c: CaseSeed) {
  return function PremiumAftermathScene({ chapter, index, total }: SceneProps) {
    const dir = getArtDirection(c);
    const dur = chapterFrames(chapter);
    const ls = lineStartFrames(chapter, dur);
    const rows = visualRows(c, chapter, ls);
    return (
      <>
        <Chrome c={c} dir={dir} chapter={chapter} index={index} total={total} dur={dur} tone="deep"
          left="SESUDAHNYA" right={chapter.dateLabel} sub="SESUDAHNYA" />
        <CaseFootage
          c={c} chapter={chapter} salt={1} chapterId="sesudahnya" x={SAFE.left} y={140} w={SAFE.width} h={480} delay={8}
          title={chapter.headline} description={chapter.dateLabel}
          accent={dir.accent} panelColor={dir.panel} zoomTo={dir.zoomTo} pan={dir.camera === "pan"}
        />
        <Kicker y={656} color={dir.accent}>SESUDAHNYA</Kicker>
        <Headline y={692} size={58} family={dir.headline}>{chapter.headline}</Headline>
        <div style={{ position: "absolute", left: SAFE.left, top: 846, width: SAFE.width, zIndex: 22 }}>
          <LineRows chapter={chapter} lines={rows.lines} starts={rows.starts} accent={dir.accent} />
          <SoftIn at={44} style={{ marginTop: 34 }}>
            <div style={{
              position: "relative", height: 420, background: `${dir.panel}F2`,
              border: "1px solid rgba(244,240,232,0.24)", borderTop: `4px solid ${dir.accent}`,
              boxShadow: "0 22px 60px rgba(0,0,0,0.5)", padding: "18px 22px",
            }}>
              {motifFor(c, chapter, { w: SAFE.width - 44, h: 384, at: 50 })}
            </div>
          </SoftIn>
        </div>
      </>
    );
  };
}

export function makePremiumScenes(c: CaseSeed): Record<string, React.ComponentType<SceneProps>> {
  const chrono = c.premiumChapters ?? c.milestones;
  const out: Record<string, React.ComponentType<SceneProps>> = {
    prolog: makeHookScene(c),
    vonis: makeVerdictScene(c),
    sesudahnya: makeAftermathScene(c),
  };
  const factories: Record<SceneVariant, (cc: CaseSeed, i: number) => React.ComponentType<SceneProps>> = {
    photo: makePhotoPanelScene,
    document: makeDocumentScene,
    timeline: makeTimelineScene,
    hero: makeHeroMotifScene,
    split: makeSplitScene,
  };
  let prev: SceneVariant | undefined;
  chrono.forEach((ch, i) => {
    const variant = pickVariant(c, { id: `bab-${i + 1}`, art: ch.art }, prev);
    prev = variant;
    out[`bab-${i + 1}`] = factories[variant](c, i);
  });
  return out;
}
