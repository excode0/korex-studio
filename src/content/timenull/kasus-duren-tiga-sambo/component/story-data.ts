/**
 * Data teks dan metadata visual untuk Kasus Duren Tiga.
 * Semua isi mengikuti story.md terbaru (editorial-6.0). Komponen scene membaca
 * array di sini agar teks, tanggal, dan urutan mudah diganti tanpa merombak scene.
 */

export type ClaimRow = {
  no: string;
  text: string;
  cue: RegExp;
};

export const VERSION_CLAIMS: ClaimRow[] = [
  { no: "01", text: "Yosua disebut melecehkan istri Sambo.", cue: /melecehkan/i },
  { no: "02", text: "Yosua menodongkan pistol.", cue: /menodongkan/i },
  { no: "03", text: "Eliezer membalas tembakan.", cue: /membalas/i },
];

export type TimelineItem = {
  date: string;
  title: string;
  detail?: string;
  cue: RegExp;
};

export const TIMELINE_05: TimelineItem[] = [
  { date: "12 JUL", title: "Tim Khusus dibentuk", detail: "Kapolri membentuk tim khusus", cue: /12 Juli/i },
  { date: "18 JUL", title: "Sambo dinonaktifkan", detail: "Dari jabatannya", cue: /18 Juli/i },
  { date: "21 JUL", title: "Presiden: tuntas & transparan", detail: "Penyelidikan diminta terbuka", cue: /Presiden/i },
  { date: "27 JUL", title: "Makam Yosua dibongkar", detail: "Untuk autopsi ulang", cue: /27 Juli/i },
  { date: "3 AGU", title: "Eliezer ditetapkan tersangka", detail: "Lebih dulu dari yang lain", cue: /Richard Eliezer/i },
  { date: "6 AGU", title: "Keterangan Eliezer berubah", detail: "Mengaku diperintah Sambo", cue: /6 Agustus/i },
  { date: "9 AGU", title: "Tidak ada baku tembak", detail: "Sambo ditetapkan tersangka", cue: /Tiga hari kemudian|tidak ada baku tembak/i },
];

export type FindingItem = {
  value: string;
  label: string;
  cue: RegExp;
};

export const FORENSIC_NUMBERS: FindingItem[] = [
  { value: "5", label: "LUKA MASUK", cue: /lima/i },
  { value: "4", label: "LUKA KELUAR", cue: /empat/i },
  { value: "1", label: "PELURU BERSARANG", cue: /satu peluru|bersarang/i },
];

export const FORENSIC_NOTES: Array<{ text: string; cue: RegExp }> = [
  { text: "Tidak ada tanda penyiksaan.", cue: /penyiksaan/i },
  { text: "Jarak tembak tidak dapat dipastikan.", cue: /jarak tembak/i },
];

export type VerdictCard = {
  name: string;
  term: string;
  accent?: "gold" | "crimson" | "ivory";
  cue: RegExp;
};

export const VERDICT_MA: VerdictCard[] = [
  { name: "SAMBO", term: "SEUMUR HIDUP", accent: "crimson", cue: /seumur hidup/i },
  { name: "PUTRI", term: "10 TAHUN", cue: /Putri/i },
  { name: "KUAT", term: "10 TAHUN", cue: /Kuat/i },
  { name: "RICKY", term: "8 TAHUN", cue: /Ricky/i },
  { name: "ELIEZER", term: "1 TAHUN 6 BULAN", cue: /Eliezer/i },
];

export const HUSBAND_NOTE =
  "Enam mantan anak buah Sambo diadili terpisah atas perintangan penyidikan.";
