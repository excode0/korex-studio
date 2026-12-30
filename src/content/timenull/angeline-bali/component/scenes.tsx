import { Narasi } from "./narasi";
import React from "react";
import { useCurrentFrame } from "remotion";
import { chapterFrames } from "../../../../lib/story";
import type { SceneProps } from "../../../dossier-types";
import { COLOR, FONT, SAFE } from "./tokens";
import { PHOTOS } from "./footage";
import {
  Board, Progress, Meta, Kicker, Headline, Reveal, PhotoPlate, Stamp,
  PaperCard, PaperLabel, PaperRule, DataRow, TimelineNode, CreditLine, FadeBlock,
  atWord, lineStarts,
} from "./primitives";
import { YardPlanDiagram, DayCountStrip, CassationSteps, DateStrip, ScalesDiagram } from "./svg-animation";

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
      <Meta left="KOREX — BERKAS 02" right="2015 — 2024" sub="ENGELINE MARGRIET MEGAWE" />
      <PhotoPlate
        photo={PHOTOS.sanurSunset}
        x={SAFE.left} y={140} w={SAFE.width} h={470} zoomTo={1.05}
        note="Foto konteks kawasan Sanur, bukan lokasi kejadian."
        footageChapterId="prolog"
      />
      <Kicker y={724}>KASUS ENGELINE · BALI</Kicker>
      <Reveal at={4} y={768} size={56} maxWidth={950}>{s1}</Reveal>
      <Reveal at={t2} y={984} size={31} color={COLOR.slate} serif={false}>{s2}</Reveal>
      <Reveal at={t3} y={1112} size={42} color={COLOR.gold}>{s3}</Reveal>
      <div style={{ position: "absolute", left: SAFE.left, top: 1430, width: SAFE.width, zIndex: 22 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT.mono, fontSize: 16, letterSpacing: "0.14em", color: COLOR.slate }}>
          <span>19 MEI 2007</span>
          <span style={{ color: COLOR.gold }}>16 MEI 2015</span>
          <span>6 DESEMBER 2024</span>
        </div>
        <div style={{ position: "relative", height: 1, background: COLOR.line, marginTop: 10 }}>
          <div style={{ position: "absolute", left: "50%", top: -4, width: 9, height: 9, background: COLOR.gold, transform: "translateX(-50%)" }} />
        </div>
      </div>
      <CreditLine left="KOREX — DOKUMENTER KRIMINAL" right="SUMBER: PUTUSAN & LIPUTAN TERVERIFIKASI" />
    </Board>
  );
}

export function AktScene({ chapter, index, total }: SceneProps) {
  const dur = chapterFrames(chapter);
  const starts = lineStarts(chapter.lines, dur);
  const tNotaris = atWord(starts, chapter.lines, /notaris|Anneke/i);
  const tTidakSah = atWord(starts, chapter.lines, /tidak sah/i);
  const tSekolah = atWord(starts, chapter.lines, /SDN|kelas dua/i);
  return (
    <Board>
      <Progress index={index} total={total} dur={dur} />
      <Meta left="SANUR, DENPASAR" right="24 MEI 2007" sub="AKTA NOTARIS" />
      <Kicker>BAB 1 · ASAL</Kicker>
      <Headline size={68}>Selembar akta, tanpa pengadilan.</Headline>
      <PaperCard y={382} h={604} delay={8}>
        <PaperLabel>VISUALISASI AKTA — BUKAN SALINAN DOKUMEN</PaperLabel>
        <div style={{ marginTop: 8, fontFamily: FONT.serif, fontSize: 50, lineHeight: 1.05, color: COLOR.paperInk }}>
          Akta pengangkatan anak
        </div>
        <div style={{ marginTop: 8, fontFamily: FONT.mono, fontSize: 15, letterSpacing: "0.06em", color: "rgba(26,23,18,0.58)" }}>
          Denpasar · 24 Mei 2007 · siapa yang hadir dan apa yang disepakati
        </div>
        <PaperRule />
        <DataRow label="PIHAK" value="Hamidah · Achmad Rosyidi · Margriet C. Megawe" at={22} />
        <DataRow label="NOTARIS" value="Anneke Wibowo" at={Math.max(34, tNotaris)} />
        <DataRow label="DASAR" value="Akta notaris — tanpa penetapan pengadilan" at={Math.max(48, tTidakSah)} />
        <FadeBlock at={Math.max(46, tTidakSah)} style={{ marginTop: 14 }}>
          <div style={{
            display: "inline-block", border: `4px solid ${COLOR.crimson}`, padding: "8px 15px",
            transform: "rotate(-2deg)", color: COLOR.crimson, fontFamily: FONT.mono,
            fontWeight: 700, fontSize: 23, letterSpacing: "0.04em",
          }}>TANPA PENETAPAN PENGADILAN</div>
        </FadeBlock>
        <FadeBlock at={Math.max(56, tSekolah)} style={{ marginTop: 20, fontFamily: FONT.body, fontWeight: 600, fontSize: 22, lineHeight: 1.38, color: "rgba(26,23,18,0.82)" }}>
          <span style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 13, letterSpacing: "0.14em", color: COLOR.crimson }}>JEJAK SEKOLAH&nbsp;&nbsp;</span>
          Kelas dua SDN 12 Sanur. Wali kelas sempat memandikannya dan memberinya makan.
        </FadeBlock>
      </PaperCard>
      <PhotoPlate
        photo={PHOTOS.denpasar}
        y={1044} h={398} label="KONTEKS KOTA — DENPASAR"
        note="Bajra Sandhi, Denpasar. Bukan rumah atau kantor notaris."
        footageChapterId="bab-1"
      />
      <Narasi chapter={chapter} dur={dur} />
      <CreditLine left="KOREX — BERKAS 02" right="SUMBER: KESAKSIAN NOTARIS, KPAI, PUTUSAN" />
    </Board>
  );
}

export function HilangScene({ chapter, index, total }: SceneProps) {
  const dur = chapterFrames(chapter);
  return (
    <Board>
      <Progress index={index} total={total} dur={dur} />
      <Meta left="JALAN SEDAP MALAM, SANUR" right="16 MEI 2015" sub="19.30 WITA" />
      <Kicker>BAB 2 · LAPORAN</Kicker>
      <Headline size={68}>Laporan pukul tujuh malam.</Headline>
      <PhotoPlate
        photo={PHOTOS.sanurBeach}
        y={396} h={588} zoomTo={1.05}
        label="KONTEKS KAWASAN — SANUR"
        note="Pantai Sanur, bukan lokasi kejadian."
        footageChapterId="bab-2"
      />
      <FadeBlock at={20} style={{ position: "absolute", left: SAFE.left, top: 1024, width: SAFE.width, zIndex: 22 }}>
        <div style={{ background: COLOR.panel, borderLeft: `4px solid ${COLOR.gold}`, padding: "24px 30px 26px" }}>
          <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 13, letterSpacing: "0.18em", color: COLOR.gold }}>
            LAPORAN KEPALA LINGKUNGAN
          </div>
          <div style={{ marginTop: 10, fontFamily: FONT.serif, fontSize: 46, lineHeight: 1.12, color: COLOR.ivory }}>
            “Engeline hilang sejak pukul tiga sore.”
          </div>
          <div style={{ marginTop: 14, fontFamily: FONT.mono, fontSize: 15, letterSpacing: "0.03em", color: COLOR.slate }}>
            Ketut Sutapa · 16 Mei 2015 · 19.30 WITA
          </div>
        </div>
      </FadeBlock>
      <FadeBlock at={34} style={{ position: "absolute", left: SAFE.left, top: 1316, width: SAFE.width, zIndex: 22 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: FONT.body, fontWeight: 600, fontSize: 27, color: COLOR.ivory }}>
          <span style={{ width: 10, height: 10, background: COLOR.gold, display: "inline-block" }} />
          Disarankan melapor ke Polsek Denpasar Timur.
        </div>
      </FadeBlock>
      <FadeBlock at={48} style={{ position: "absolute", left: SAFE.left, top: 1416, width: SAFE.width, zIndex: 22 }}>
        <DateStrip at={48} w={SAFE.width} items={[
          { date: "15.00 WITA", label: "Terakhir terlihat bermain di depan rumah" },
          { date: "19.30 WITA", label: "Laporan hilang disampaikan" },
        ]} />
      </FadeBlock>
      <Narasi chapter={chapter} dur={dur} />
      <CreditLine left="KOREX — BERKAS 02" right="SUMBER: KESAKSIAN KETUT SUTAPA" />
    </Board>
  );
}

export function TemuanScene({ chapter, index, total }: SceneProps) {
  const dur = chapterFrames(chapter);
  const starts = lineStarts(chapter.lines, dur);
  const tKandang = atWord(starts, chapter.lines, /kandang/i);
  const tAutopsi = atWord(starts, chapter.lines, /Autopsi/i);
  const tAgus = atWord(starts, chapter.lines, /Agus/i);
  return (
    <Board tone="deep">
      <Progress index={index} total={total} dur={dur} />
      <Meta left="JALAN SEDAP MALAM NO. 26" right="10 JUNI 2015" sub="HARI KE-25" />
      <Kicker>BAB 3 · PENEMUAN</Kicker>
      <Headline size={68}>Tubuh itu ada di rumah sendiri.</Headline>
      <PaperCard y={382} h={560} delay={8}>
        <PaperLabel>VISUALISASI TEMUAN — BUKAN FOTO JENAZAH</PaperLabel>
        <div style={{ marginTop: 8, fontFamily: FONT.serif, fontSize: 48, lineHeight: 1.05, color: COLOR.paperInk }}>
          Pemeriksaan ulang
        </div>
        <div style={{ marginTop: 8, fontFamily: FONT.mono, fontSize: 15, letterSpacing: "0.04em", color: "rgba(26,23,18,0.58)" }}>
          Rabu, 10 Juni 2015 · rumah keluarga di Sanur
        </div>
        <PaperRule />
        <DataRow label="HARI KE" value="25 hari sejak laporan hilang" at={22} />
        <DataRow label="TEMUAN" value="Tubuh terkubur di dekat kandang ayam" at={Math.max(40, tKandang)} />
        <DataRow label="AUTOPSI" value="Kematian akibat kekerasan tumpul di kepala" at={Math.max(56, tAutopsi)} />
        <FadeBlock at={30} style={{ marginTop: 20 }}>
          <DayCountStrip at={30} w={820} />
        </FadeBlock>
        <FadeBlock at={Math.max(70, tAgus)} style={{ marginTop: 16 }}>
          <div style={{
            display: "inline-block", border: `4px solid ${COLOR.crimson}`, padding: "8px 15px",
            transform: "rotate(-2deg)", color: COLOR.crimson, fontFamily: FONT.mono,
            fontWeight: 700, fontSize: 24, letterSpacing: "0.04em",
          }}>AGUS TAY — TERSANGKA</div>
        </FadeBlock>
      </PaperCard>
      <FadeBlock at={Math.max(64, tAutopsi)} style={{ position: "absolute", left: SAFE.left, top: 992, width: SAFE.width, zIndex: 20 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", borderTop: `1px solid ${COLOR.line}`, borderBottom: `1px solid ${COLOR.line}` }}>
          {[
            ["TANGGAL", "10 Juni 2015"],
            ["LOKASI", "Dekat kandang ayam"],
            ["SEBAB", "Kekerasan tumpul"],
          ].map(([label, value], i) => (
            <div key={label} style={{ padding: "20px 20px 22px", borderLeft: i === 0 ? undefined : `1px solid ${COLOR.line}` }}>
              <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 12, letterSpacing: "0.18em", color: COLOR.gold }}>{label}</div>
              <div style={{ marginTop: 9, fontFamily: FONT.body, fontWeight: 600, fontSize: 25, lineHeight: 1.2, color: COLOR.ivory }}>{value}</div>
            </div>
          ))}
        </div>
      </FadeBlock>
      <FadeBlock at={Math.max(40, tKandang)} style={{ position: "absolute", left: SAFE.left, top: 1196, width: SAFE.width, zIndex: 20 }}>
        <YardPlanDiagram at={Math.max(40, tKandang)} w={SAFE.width} h={300} />
      </FadeBlock>
      <Narasi chapter={chapter} dur={dur} />
      <CreditLine left="KOREX — BERKAS 02" right="SUMBER: PUTUSAN, PEMERIKSAAN POLISI, AUTOPSI" />
    </Board>
  );
}

export function BalikScene({ chapter, index, total }: SceneProps) {
  const dur = chapterFrames(chapter);
  const starts = lineStarts(chapter.lines, dur);
  const frame = useCurrentFrame();
  const t10 = atWord(starts, chapter.lines, /10 Juni/);
  const t14 = atWord(starts, chapter.lines, /Empat hari/);
  const t17 = atWord(starts, chapter.lines, /17 Juni/);
  const t28 = atWord(starts, chapter.lines, /28 Juni/);
  return (
    <Board>
      <Progress index={index} total={total} dur={dur} />
      <Meta left="PENYIDIKAN · POLDA BALI" right="10—17 JUNI 2015" sub="VERSI YANG BERUBAH" />
      <Kicker>BAB 4 · VERSI</Kicker>
      <Headline size={64}>Pengakuan pertama, lalu berbalik.</Headline>
      <div style={{ position: "absolute", left: 169, top: 452, width: 1, height: 720, background: COLOR.line, zIndex: 15 }} />
      <TimelineNode
        x={SAFE.left} y={424} date="10 JUN"
        title="Agus Tay ditetapkan sebagai tersangka"
        detail="Pemeriksaan ulang rumah · hari yang sama"
        at={t10} active={frame >= t10 && frame < Math.max(t10 + 30, t14)} accent={COLOR.gold}
      />
      <TimelineNode
        x={SAFE.left} y={612} date="14 JUN"
        title="Margriet ditahan sebagai tersangka penelantaran anak"
        detail="Setelah pemeriksaan di Polda Bali"
        at={t14} active={frame >= t14 && frame < Math.max(t14 + 30, t17)} accent={COLOR.gold}
      />
      <TimelineNode
        x={SAFE.left} y={812} date="17 JUN"
        title="Agus menarik pengakuan · melalui pengacara menuduh Margriet"
        detail="Margriet membantah · berstatus allegasi"
        at={t17} active={frame >= t17 && frame < Math.max(t17 + 30, t28)} accent={COLOR.coral}
      />
      <TimelineNode
        x={SAFE.left} y={1034} date="28 JUN"
        title="Margriet ditetapkan sebagai tersangka pembunuhan"
        detail="Sepuluh hari setelah keterangan Agus berubah"
        at={t28} active={frame >= t28} accent={COLOR.gold}
      />
      <Stamp
        text="ALLEGASI — BUKAN FAKTA PUTUSAN"
        at={Math.max(t17 + 20, 250)} x={418} y={1296} rotate={-3}
        color={COLOR.coral} size={23}
      />
      <Narasi chapter={chapter} dur={dur} />
      <CreditLine left="KOREX — BERKAS 02" right="SUMBER: PERNYATAAN POLISI, PENGACARA, PUTUSAN" />
    </Board>
  );
}

export function SidangScene({ chapter, index, total }: SceneProps) {
  const dur = chapterFrames(chapter);
  const starts = lineStarts(chapter.lines, dur);
  const tFirst = Math.max(18, atWord(starts, chapter.lines, /22 Oktober/));
  const tMargriet = atWord(starts, chapter.lines, /Jaksa mendakwa/);
  const tAgus = atWord(starts, chapter.lines, /Agus didakwa/);
  const t12 = atWord(starts, chapter.lines, /12 tahun/);
  return (
    <Board>
      <Progress index={index} total={total} dur={dur} />
      <Meta left="PENGADILAN NEGERI DENPASAR" right="22 OKTOBER 2015" sub="SIDANG PERTAMA" />
      <Kicker>BAB 5 · PERSIDANGAN</Kicker>
      <Headline size={68}>Dua meja, dua cerita.</Headline>
      <PaperCard y={378} h={712} delay={8}>
        <PaperLabel>DAKWAAN & TUNTUTAN — RINGKASAN BERKAS</PaperLabel>
        <div style={{ marginTop: 6, fontFamily: FONT.mono, fontSize: 15, letterSpacing: "0.04em", color: "rgba(26,23,18,0.58)" }}>
          Kamis, 22 Oktober 2015 · agenda pembacaan dakwaan
        </div>
        <PaperRule margin="18px 0 10px" />
        <FadeBlock at={tMargriet}>
          <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 15, letterSpacing: "0.16em", color: COLOR.crimson }}>
            MARGRIET C. MEGAWE · 863/PID.B/2015/PN DPS
          </div>
          <div style={{ marginTop: 5, fontFamily: FONT.serif, fontSize: 43, lineHeight: 1.08, color: COLOR.paperInk }}>
            Dakwaan jaksa
          </div>
          <div style={{ marginTop: 12, fontFamily: FONT.body, fontWeight: 600, fontSize: 28, lineHeight: 1.32, color: COLOR.paperInk }}>
            Pembunuhan berencana · eksploitasi anak · penelantaran anak · diskriminasi anak
          </div>
          <div style={{ marginTop: 12, fontFamily: FONT.mono, fontSize: 15, letterSpacing: "0.04em", color: "rgba(26,23,18,0.62)" }}>
            TANGGAPAN: MEMBANTAH DAKWAAN
          </div>
        </FadeBlock>
        <PaperRule margin="22px 0 18px" />
        <FadeBlock at={tAgus}>
          <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 15, letterSpacing: "0.16em", color: "#8B6B22" }}>
            AGUS TAY · 864/PID.B/2015/PN DPS
          </div>
          <div style={{ marginTop: 5, fontFamily: FONT.serif, fontSize: 43, lineHeight: 1.08, color: COLOR.paperInk }}>
            Dakwaan & tuntutan
          </div>
          <div style={{ marginTop: 12, fontFamily: FONT.body, fontWeight: 600, fontSize: 28, lineHeight: 1.32, color: COLOR.paperInk }}>
            Membiarkan kekerasan terhadap anak · mengubur jenazah untuk menyembunyikan kematian
          </div>
        </FadeBlock>
        <FadeBlock at={t12} style={{ marginTop: 18 }}>
          <div style={{ display: "inline-block", background: COLOR.paperInk, color: COLOR.paper, padding: "10px 16px", fontFamily: FONT.mono, fontWeight: 700, fontSize: 22, letterSpacing: "0.04em" }}>
            TUNTUTAN JPU: 12 TAHUN
          </div>
        </FadeBlock>
        <FadeBlock at={Math.max(t12 + 24, 200)} style={{ marginTop: "auto", paddingTop: 18, borderTop: "1px solid rgba(26,23,18,0.2)", fontFamily: FONT.body, fontWeight: 600, fontSize: 22, lineHeight: 1.36, color: "rgba(26,23,18,0.74)" }}>
          Majelis kemudian memvonis Agus <strong>10 tahun</strong> karena dinilai membantu pembunuhan berencana.
        </FadeBlock>
      </PaperCard>
      <FadeBlock at={Math.max(30, tFirst)} style={{ position: "absolute", left: SAFE.left, top: 1128, width: SAFE.width, zIndex: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <ScalesDiagram at={Math.max(30, tFirst)} w={270} h={216} />
          <div style={{ flex: 1, paddingTop: 26 }}>
            <DateStrip at={Math.max(30, tFirst)} w={620} items={[
              { date: "22 OKT 2015", label: "Sidang pertama · PN Denpasar" },
              { date: "29 FEB 2016", label: "Vonis tingkat pertama" },
            ]} />
          </div>
        </div>
      </FadeBlock>
      <Narasi chapter={chapter} dur={dur} />
      <CreditLine left="KOREX — BERKAS 02" right="SUMBER: PN DENPASAR, KEJAKSAAN NEGERI DENPASAR" />
    </Board>
  );
}

export function VonisScene({ chapter, index, total }: SceneProps) {
  const dur = chapterFrames(chapter);
  const starts = lineStarts(chapter.lines, dur);
  const tMargriet = atWord(starts, chapter.lines, /Margriet dijatuhi/);
  const tAgus = atWord(starts, chapter.lines, /Agus Tay divonis/);
  const tBanding = atWord(starts, chapter.lines, /Banding Margriet/);
  return (
    <Board tone="deep">
      <Progress index={index} total={total} dur={dur} />
      <Meta left="PENGADILAN NEGERI DENPASAR" right="29 FEBRUARI 2016" sub="PUTUSAN" />
      <Kicker>VONIS</Kicker>
      <Headline size={66}>Seumur hidup dan sepuluh tahun.</Headline>
      <PaperCard y={382} h={620} delay={8}>
        <PaperLabel>AMAR PUTUSAN — RINGKASAN</PaperLabel>
        <div style={{ marginTop: 6, fontFamily: FONT.mono, fontSize: 15, letterSpacing: "0.04em", color: "rgba(26,23,18,0.58)" }}>
          Majelis hakim: Edward Harris Sinaga · I Wayan Sukanila · Agus Walujo Tjahjono
        </div>
        <PaperRule margin="20px 0 16px" />
        <FadeBlock at={tMargriet}>
          <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 15, letterSpacing: "0.16em", color: COLOR.crimson }}>
            MARGRIET C. MEGAWE
          </div>
          <div style={{ marginTop: 2, fontFamily: FONT.serif, fontSize: 72, lineHeight: 1.0, color: COLOR.paperInk }}>
            Seumur hidup
          </div>
          <div style={{ marginTop: 8, fontFamily: FONT.body, fontWeight: 600, fontSize: 22, lineHeight: 1.3, color: "rgba(26,23,18,0.76)" }}>
            Terbukti: pembunuhan berencana, eksploitasi anak, penelantaran, dan diskriminasi anak.
          </div>
        </FadeBlock>
        <PaperRule margin="20px 0 16px" />
        <FadeBlock at={tAgus}>
          <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 15, letterSpacing: "0.16em", color: "#8B6B22" }}>
            AGUS TAY
          </div>
          <div style={{ marginTop: 2, fontFamily: FONT.serif, fontSize: 72, lineHeight: 1.0, color: COLOR.paperInk }}>
            10 tahun
          </div>
          <div style={{ marginTop: 8, fontFamily: FONT.body, fontWeight: 600, fontSize: 22, lineHeight: 1.3, color: "rgba(26,23,18,0.76)" }}>
            Karena membantu pembunuhan berencana dan mengubur jenazah.
          </div>
        </FadeBlock>
        <FadeBlock at={Math.max(tAgus + 12, 34)} style={{ marginTop: 16, display: "flex", justifyContent: "flex-end" }}>
          <div style={{
            border: `5px solid ${COLOR.crimson}`, padding: "5px 13px", transform: "rotate(-2deg)",
            color: COLOR.crimson, fontFamily: FONT.mono, fontWeight: 700,
            fontSize: 24, letterSpacing: "0.06em",
          }}>INKRAH · 29 FEB 2016</div>
        </FadeBlock>
      </PaperCard>
      <FadeBlock at={tBanding} style={{ position: "absolute", left: SAFE.left, top: 1040, width: SAFE.width, zIndex: 24 }}>
        <CassationSteps at={tBanding} w={SAFE.width} h={210} />
      </FadeBlock>
      <FadeBlock at={Math.max(tBanding + 28, 180)} style={{ position: "absolute", left: SAFE.left, top: 1296, width: SAFE.width, zIndex: 22 }}>
        <div style={{ fontFamily: FONT.mono, fontSize: 16, letterSpacing: "0.02em", color: COLOR.slate }}>
          Kasasi Agus juga ditolak · 25 Februari 2017 · pidana 10 tahun tetap
        </div>
      </FadeBlock>
      <Narasi chapter={chapter} dur={dur} />
      <CreditLine left="KOREX — BERKAS 02" right="SUMBER: PUTUSAN PN, PT, MA & BERITA TERVERIFIKASI" />
    </Board>
  );
}

export function SesudahScene({ chapter, index, total }: SceneProps) {
  const dur = chapterFrames(chapter);
  const starts = lineStarts(chapter.lines, dur);
  const tName = atWord(starts, chapter.lines, /Namanya Engeline/);
  const tMargriet = atWord(starts, chapter.lines, /Margriet meninggal/);
  const tAlmost = atWord(starts, chapter.lines, /Hampir sembilan/);
  return (
    <Board tone="deep">
      <Progress index={index} total={total} dur={dur} />
      <PhotoPlate
        photo={PHOTOS.sanurSunset}
        x={SAFE.left} y={118} w={SAFE.width} h={540} dim={0.68} zoomTo={1.05}
        note="Pantai Sanur, konteks kawasan — bukan lokasi kejadian."
        footageChapterId="sesudahnya"
      />
      <Meta left="SESUDAHNYA" right="6 DESEMBER 2024" sub="DI RUMAH SAKIT" />
      <Kicker y={774}>ACT 06 · SESUDAHNYA</Kicker>
      <Reveal at={6} y={812} size={70} maxWidth={960}>Nama yang tetap tinggal.</Reveal>
      <FadeBlock at={Math.max(22, tMargriet)} style={{ position: "absolute", left: SAFE.left, top: 958, width: SAFE.width, zIndex: 24 }}>
        <div style={{ display: "flex", alignItems: "stretch", gap: 22 }}>
          <div style={{ width: 7, background: COLOR.gold, flexShrink: 0 }} />
          <div>
            <div style={{ fontFamily: FONT.serif, fontSize: 44, lineHeight: 1.08, color: COLOR.ivory }}>
              Margriet meninggal 6 Desember 2024.
            </div>
            <div style={{ marginTop: 12, fontFamily: FONT.mono, fontSize: 16, letterSpacing: "0.05em", color: COLOR.slate }}>
              GAGAL GINJAL KRONIS · USIA 69 TAHUN · HAMPIR SEMBILAN TAHUN MENJALANI PIDANA
            </div>
          </div>
        </div>
      </FadeBlock>
      <FadeBlock at={Math.max(72, tName)} style={{ position: "absolute", left: SAFE.left, top: 1136, width: SAFE.width, zIndex: 24 }}>
        <div style={{ fontFamily: FONT.serif, fontSize: 52, lineHeight: 1.08, color: COLOR.ivory }}>
          Engeline Margriet Megawe
        </div>
        <div style={{ marginTop: 12, fontFamily: FONT.mono, fontWeight: 700, fontSize: 23, letterSpacing: "0.1em", color: COLOR.gold }}>
          19 MEI 2007 — 16 MEI 2015
        </div>
        <div style={{ marginTop: 10, fontFamily: FONT.body, fontWeight: 600, fontSize: 28, color: "rgba(244,240,232,0.86)" }}>
          Tujuh tahun. Tiga hari sebelum ulang tahunnya yang kedelapan.
        </div>
      </FadeBlock>
      <FadeBlock at={Math.max(90, tAlmost)} style={{ position: "absolute", left: SAFE.left, top: 1420, width: SAFE.width, zIndex: 22 }}>
        <div style={{ fontFamily: FONT.mono, fontSize: 14, letterSpacing: "0.1em", color: COLOR.slate }}>
          KASUS INI MENYOROTI ADOPSI TANPA PENETAPAN PENGADILAN
        </div>
      </FadeBlock>
      <Narasi chapter={chapter} dur={dur} />
      <CreditLine left="KOREX — BERKAS 02" right="SUMBER: ANTARA, CNN INDONESIA, KPAI, PUTUSAN" />
    </Board>
  );
}
