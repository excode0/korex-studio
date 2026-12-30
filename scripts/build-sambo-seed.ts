#!/usr/bin/env tsx
/**
 * Membangun field editorial seed Sambo (manifest.json) dari chapters.json kanonis
 * (PROMP Phase 2 → Layer A). Field lain seed (cast/places/evidence/pacing) dipertahankan.
 * `day` dihitung dari eventDate terhadap eraStart — jangan ditulis manual.
 * Pakai: npx tsx scripts/build-sambo-seed.ts
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dir = join(process.cwd(), "src/content/kriminal/kasus-duren-tiga-sambo");
const doc = JSON.parse(readFileSync(join(dir, "chapters.json"), "utf8")) as Record<string, unknown>;
const seed = JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")) as Record<string, unknown> & {
  eraStart: string;
};

const DAY_MS = 86_400_000;
const era = Date.parse(`${seed.eraStart}T00:00:00Z`);
const dayOf = (iso: string) => Math.round((Date.parse(`${iso}T00:00:00Z`) - era) / DAY_MS);

type Ch = {
  id: string; chapter: string; eventDate: string; dateLabel: string;
  headline: string; art: string; highlight: string[]; lines: string[];
};
const chapters = doc.chapters as Ch[];
const premium = chapters.map((c) => ({
  chapter: c.chapter,
  day: dayOf(c.eventDate),
  eventDate: c.eventDate,
  dateLabel: c.dateLabel,
  headline: c.headline,
  lines: c.lines,
  art: c.art,
  highlight: c.highlight,
}));
seed.premiumChapters = premium;
seed.milestones = premium.map((c) => ({ ...c }));
const v = doc.verdict as Ch;
const a = doc.aftermath as Ch;
seed.verdict = { headline: v.headline, lines: v.lines, art: v.art, eventDate: v.eventDate, dateLabel: v.dateLabel, highlight: v.highlight };
seed.aftermath = { headline: a.headline, lines: a.lines, art: a.art, eventDate: a.eventDate, dateLabel: a.dateLabel, highlight: a.highlight };
seed.hook = doc.hook;
seed.summary = doc.summary;
seed.statusNote = doc.statusNote;

/** Sumber register (docs/audit/...-source-register.md) — menggantikan URL beranda lama. */
seed.sources = [
  { label: "Putusan kasasi MA 813 K/Pid/2023 (Sambo)", publisher: "Mahkamah Agung", url: "https://putusan3.mahkamahagung.go.id/direktori/putusan/zaee455b5b243ef29e1d313132383336.html", kind: "putusan", note: "SRC-COURT-01 · 8 Agu 2023" },
  { label: "Putusan PN Jakarta Selatan perkara Sambo", publisher: "Pengadilan Negeri Jakarta Selatan", url: "https://jdih.mahkamahagung.go.id/storage/uploads/produk_hukum/Putusan%20Pengadilan%20Negeri%20Jakarta%20Selatan%20Nomor%20796/Pid.B/2022/PN%20JKT.SEL/1702263471_PN_JKT.SEL_2022_Pid.B_796_putusan_akhir.pdf", kind: "putusan", note: "SRC-COURT-02 · 796/Pid.B/2022" },
  { label: "Putusan obstruction DVR CCTV (Baiquni dkk.)", publisher: "Pengadilan Negeri Jakarta Selatan", url: "https://jdih.mahkamahagung.go.id/storage/uploads/produk_hukum/Putusan%20Pengadilan%20Negeri%20Jakarta%20Selatan%20Nomor%20804/Pid.Sus/2022/PN%20JKT.SEL/1702264275_PN_JKT.SEL_2022_Pid.Sus_804_putusan_akhir.pdf", kind: "putusan", note: "SRC-COURT-03 · 804/Pid.Sus/2022" },
  { label: "Putusan obstruction DVR CCTV (terdakwa lain)", publisher: "Pengadilan Negeri Jakarta Selatan", url: "https://jdih.mahkamahagung.go.id/storage/uploads/produk_hukum/Putusan%20Pengadilan%20Negeri%20Jakarta%20Selatan%20Nomor%20806/Pid.Sus/2022/PN%20JKT.SEL/1702264039_PN_JKT.SEL_2022_Pid.Sus_806_putusan_akhir.pdf", kind: "putusan", note: "SRC-COURT-04 · 806/Pid.Sus/2022" },
  { label: "Hasil autopsi ulang Brigadir J: hanya luka tembak", publisher: "Tribratanews Polri", url: "https://tribratanews.polri.go.id/article/hasil-autopsi-ulang-brigadir-j-hanya-ada-luka-tembak", kind: "resmi", note: "SRC-OFFICIAL-01 · 22 Agu 2022" },
  { label: "Polri tetapkan empat tersangka (peran masing-masing)", publisher: "Tribratanews Polri", url: "https://tribratanews.polri.go.id/article/polri-tetapkan-empat-tersangka-kasus-pembunuhan-brigadir-j-ini-peran-masing-masing", kind: "resmi", note: "SRC-OFFICIAL-02 · 10 Agu 2022" },
  { label: "Kasus tewasnya Brigadir J, Jokowi: buka apa adanya, jangan ditutupi", publisher: "Kompas", url: "https://nasional.kompas.com/read/2022/07/21/16091131/kasus-tewasnya-brigadir-j-jokowi-buka-apa-adanya-jangan-ditutupi", kind: "berita", note: "SRC-OFFICIAL-05 (Setneg.go.id) · 21 Jul 2022" },
  { label: "Daftar lengkap putusan kasasi Sambo Cs di MA", publisher: "CNN Indonesia", url: "https://www.cnnindonesia.com/nasional/20230808204209-12-983593/daftar-lengkap-putusan-kasasi-sambo-cs-di-ma", kind: "berita", note: "SRC-NEWS-14 · 8 Agu 2023" },
  { label: "Hakim: kekerasan seksual Brigadir J ke Putri tak dapat dibuktikan", publisher: "CNN Indonesia", url: "https://www.cnnindonesia.com/nasional/20230213122052-12-912335/hakim-kekerasan-seksual-brigadir-j-ke-putri-tak-dapat-dibuktikan", kind: "berita", note: "SRC-NEWS-08 · 13 Feb 2023" },
  { label: "Kapolri bentuk tim khusus (12 Juli 2022)", publisher: "Detik", url: "https://news.detik.com/berita/d-6175745/kapolri-bentuk-timsus-demi-atasi-isu-liar-kasus-brigadir-j", kind: "berita", note: "SRC-NEWS-02" },
  { label: "Hasil autopsi ulang Brigadir J: 4 peluru tembus, 1 bersarang", publisher: "CNN Indonesia", url: "https://www.cnnindonesia.com/nasional/20220822070335-12-837321/hasil-autopsi-ulang-brigadir-j-4-peluru-tembus-1-bersarang", kind: "berita", note: "SRC-NEWS-07 · 22 Agu 2022" },
  { label: "Daftar vonis enam eks anak buah Sambo (obstruction)", publisher: "Detik", url: "https://www.detik.com/bali/hukum-dan-kriminal/d-6591177/daftar-vonis-6-eks-anak-buah-ferdy-sambo-di-kasus-pembunuhan-yosua", kind: "berita", note: "SRC-NEWS-12 · 27 Feb 2023" },
  { label: "Cuti bersyarat Richard Eliezer sejak 4 Agustus 2023", publisher: "Antara", url: "https://kalteng.antaranews.com/berita/650070/richard-eliezer-bebas-bersyarat", kind: "berita", note: "SRC-NEWS-17 · 9 Agu 2023" },
  { label: "Timeline putusan PN Jakarta Selatan 13–15 Februari 2023", publisher: "Kompas", url: "https://nasional.kompas.com/read/2023/07/12/13232191/timeline-kasus-pembunuhan-brigadir-j-hingga-berujung-hukuman-mati-untuk?page=3", kind: "berita", note: "SRC-NEWS-10" },
];

writeFileSync(join(dir, "manifest.json"), JSON.stringify(seed, null, 1) + "\n", "utf8");
console.log("Seed Sambo dibangun dari chapters.json:");
for (const c of premium) console.log(`  ${c.chapter.padEnd(28)} day=${String(c.day).padStart(4)}  ${c.eventDate}  ${c.dateLabel}`);
console.log(`  vonis        day=${String(dayOf(v.eventDate)).padStart(4)}  ${v.eventDate}`);
console.log(`  sesudahnya   day=${String(dayOf(a.eventDate)).padStart(4)}  ${a.eventDate}`);
console.log(`Sumber: ${(seed.sources as unknown[]).length} entri register.`);
