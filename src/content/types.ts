/**
 * KOREX — skema konten kriminal.
 * Satu konten = satu folder src/content/{kategori}/{id-konten}/ dengan manifest.json,
 * manifest-narasi.json, manifest-visual.json, dan berkas adegan khusus konten.
 * `buildChapters()` (lib/story.ts) mengubah data riset ini menjadi bab video:
 *   0 hook · 1 aset nyata (tokoh+tempat) · latar · kronologi · vonis · sesudahnya · SUMBER
 * Bab SUMBER selalu terakhir — tidak bisa dilewati (divalidasi scripts/validate-content.mjs).
 */

export type CaseStatus =
  | "vonis-inkrah" // putusan berkekuatan hukum tetap / pelaku meninggal / selesai
  | "berjalan" // proses hukum masih berlangsung — wajib label praduga tak bersalah
  | "belum-terpecahkan" // tidak ada tersangka teridentifikasi resmi
  | "historis"; // peristiwa sejarah yang sudah mapan dalam catatan

export type SubGenre =
  | "pembunuhan"
  | "pembunuhan-berantai"
  | "drama-pengadilan"
  | "korupsi"
  | "penipuan"
  | "terorisme"
  | "kejahatan-terorganisir"
  | "penculikan"
  | "misteri-belum-terpecahkan"
  | "kecelakaan-kelalaian"
  | "kejahatan-siber"
  | "fakta-menarik"
  | "teknologi";

/** Channel penerbit konten. Kosong = timenull (default historis). */
export type ChannelId = "timenull" | "korex" | "excode";

export interface RealAsset {
  /** Jenis aset nyata yang ditampilkan SEBELUM ilustrasi mengambil alih. */
  kind: "tokoh" | "tempat" | "bukti" | "dokumen";
  label: string;
  caption: string;
  /** URL foto nyata (Wikimedia Commons terverifikasi). Kosong = kartu ilustrasi cadangan. */
  imageUrl?: string;
  pageTitle?: string; // judul berkas Commons, untuk kredit
  credit?: string;
  license?: string;
  sourceUrl: string; // halaman asal foto / artikel
  /** Kode warna konsisten lintas video (dari referensi v5). */
  color: string;
}

/** Pengaturan tempo video per kasus (opsional). Kosong = default lib/story.ts. */
export interface Pacing {
  /** Kecepatan baca narasi (kata per detik). Default 3.4. */
  wordsPerSecond?: number;
  /** Jeda napas ekstra per bab (detik). Default 0.9. */
  extraSec?: number;
  /** Waktu tayang minimum aset nyata/foto (detik). Default 1.8. */
  photoHoldSec?: number;
  /** Waktu tayang minimum kartu placeholder (detik). Default 1.8. */
  placeholderHoldSec?: number;
  /** Ekor ekstra di akhir bab setelah cue terakhir (detik). Default 0. */
  tailSec?: number;
  /** Jeda bersih antar cue agar ilustrasi adegan terlihat (detik). Default 0. */
  cueGapSec?: number;
  /** Batas jumlah cue per bab. Default 4. */
  maxCuesPerChapter?: number;
}

/** Baris riset mentah dari JSON kasus. */
export interface CaseSeed {
  slug: string;
  title: string;
  subtitle: string;
  subGenre: SubGenre;
  /** Channel: timenull (kriminal/noir, default) · korex (fakta menarik) · excode (teknologi). */
  channel?: ChannelId;
  region: "Indonesia" | "Dunia";
  yearLabel: string;
  eraStart: string; // ISO date kejadian utama (untuk day-counter)
  dayCounterLabel: string; // mis. "HARI KE-N SEJAK 8 JULI 2022"
  status: CaseStatus;
  statusNote: string;
  contentWarning: string;
  hook: string; // satu kalimat pembuka, ditampilkan besar di bab 1
  /** Durasi audio VO prolog asli (detik, termasuk jeda) bila sudah direkam — mengoverride estimasi kata. */
  hookAudioSec?: number;
  summary: string; // ringkasan riset 3-5 kalimat (halaman detail)
  cast: Array<Omit<RealAsset, "kind"> & { role: string; wikiTitle?: string }>;
  places: Array<Omit<RealAsset, "kind"> & { wikiTitle?: string }>;
  evidence: Array<Omit<RealAsset, "kind"> & { wikiTitle?: string }>;
  /** Kronologi riset: tanggal, hari ke-N, judul bab, 2 kalimat narasi teratribusi. */
  milestones: Array<{
    dateLabel: string;
    day: number; // hari ke-N sejak eraStart (negatif = kilas balik)
    chapter: string;
    headline: string;
    lines: string[]; // 2–4 baris narasi per bab (dibulatkan otomatik oleh lib/story.ts)
    art: ArtKind;
    highlight?: string[];
    /** Tanggal peristiwa ISO (YYYY-MM-DD). Bila terisi, `day` diturunkan programatis dari eraStart. */
    eventDate?: string;
    /** Durasi audio narasi asli (detik) bila sudah direkam — mengoverride estimasi kata.
     *  Kosong = estimasi berbobot kata di lib/timing.ts (dinyatakan sebagai estimasi). */
    audioSec?: number;
  }>;
  verdict: {
    headline: string;
    lines: string[];
    art: ArtKind;
    audioSec?: number;
    eventDate?: string;
    dateLabel?: string;
    highlight?: string[];
  };
  aftermath: {
    headline: string;
    lines: string[];
    art: ArtKind;
    audioSec?: number;
    eventDate?: string;
    dateLabel?: string;
    highlight?: string[];
  };
  /** Referensi premium (hanya Sambo) — bila ada, bab kronologi diambil manual, bukan dari milestones. */
  premiumChapters?: PremiumChapter[];
  /** Tempo video khusus kasus ini. */
  pacing?: Pacing;
  sources: SourceRef[];
}

export interface PremiumChapter {
  chapter: string;
  day: number;
  dateLabel: string;
  headline: string;
  lines: string[];
  art: ArtKind;
  highlight?: string[];
  audioSec?: number;
  /** Tanggal peristiwa ISO — day diturunkan darinya di buildChapters (PROMP Part 3). */
  eventDate?: string;
}

export interface SourceRef {
  label: string;
  publisher: string;
  url: string;
  kind: "putusan" | "berita" | "ensiklopedia" | "resmi" | "buku-riset";
  note?: string;
}

export type ArtKind =
  | "house-night"
  | "street"
  | "court"
  | "prison"
  | "evidence"
  | "map"
  | "press"
  | "victim-tribute"
  | "archive"
  | "city";
