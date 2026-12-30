#!/usr/bin/env tsx
/**
 * Evaluasi segmentasi semantik caption: bandingkan algoritma LAMA (greedy
 * >=5 kata / >=26 karakter / tanda baca, salinan story.ts pra-refactor) dengan
 * segmentSentence BARU dari src/lib/story.ts.
 *
 * Pakai: npx tsx scripts/eval-chunking.ts
 * Exit 1 bila rekonstruksi baru gagal atau ada chunk baru yang berakhir
 * menggantung (preposisi/konjungsi) pada kasus uji.
 */
import { segmentSentence } from "../src/lib/story";

/** Algoritma lama persis seperti sebelum refactor (untuk perbandingan). */
function oldCaptionChunks(lines: string[]): string[] {
  const out: string[] = [];
  for (const line of lines) {
    const words = line.split(/\s+/).filter(Boolean);
    let cur: string[] = [];
    for (const w of words) {
      cur.push(w);
      if (cur.length >= 5 || cur.join(" ").length >= 26 || /[,.:;?!”]$/.test(w)) {
        out.push(cur.join(" ")); cur = [];
      }
    }
    if (cur.length) out.push(cur.join(" "));
  }
  return out.length ? out : lines;
}

const DANGLING = new Set([
  "di", "ke", "dari", "pada", "dalam", "untuk", "dengan", "tanpa", "oleh", "tentang",
  "selama", "sampai", "hingga", "sejak", "antara", "terhadap", "bagi", "atas",
  "yang", "dan", "atau", "tetapi", "namun", "karena", "sehingga", "agar", "supaya",
  "ketika", "saat", "sebelum", "sesudah", "setelah", "meskipun", "walaupun", "sedangkan", "lalu",
  "sangat", "lebih", "paling", "begitu", "cukup", "agak", "akan", "telah", "sudah", "sedang",
  "harus", "dapat", "bisa", "mulai", "pernah",
]);
const core = (w: string) =>
  w.toLowerCase().replace(/^["“‘'(\[]+/u, "").replace(/["”’')\].,;:!?]+$/u, "");

const CASES: Array<{ cat: string; text: string }> = [
  { cat: "contoh-task", text: "Alexander Pichushkin dipindahkan menjalani seumur hidupnya di kompleks penjara sangat terpencil di Arktik Rusia." },
  { cat: "investigasi+tanggal", text: "Pada 5 Agustus 2025 pengadilan menjatuhkan hukuman mati atas pembunuhan berencana terhadap korban." },
  { cat: "nama-tempat", text: "Polisi menangkap pelaku di sebuah rumah kosong di Padang Kabau setelah dua hari pencarian intensif." },
  { cat: "vonis+tanggal", text: "Vonis itu dibacakan dalam sidang terbuka di Pengadilan Negeri Cikarang pada 21 November 2025." },
  { cat: "daftar+angka", text: "Ia mengaku telah membunuh 65 orang, memperkosa 23 perempuan, dan merampok lima kali di empat provinsi yang berbeda." },
  { cat: "klausa-ketika", text: "Ketika juri membacakan putusannya, keluarga korban menangis di ruang sidang sementara terdakwa tetap diam membisu." },
  { cat: "sejarah+tanggal", text: "Peristiwa itu terjadi pada malam 11 Januari 1992 setelah perselisihan asmara remaja di Madison, Indiana, memanas berbulan-bulan." },
  { cat: "kalimat-pendek", text: "Vonis itu dibacakan hari ini." },
  { cat: "kalimat-sangat-pendek", text: "Ia tidak mengaku bersalah." },
  { cat: "investigasi-panjang", text: "Penyidik federal kemudian menghubungkan bukti serat dan rambut dari kendaraan tersangka dengan jasad-jasad korban yang ditemukan di sepanjang koridor jalan bebas antarnegara bagian selama bertahun-tahun penyelidikan awal itu." },
  { cat: "statistik", text: "Sebanyak 2.410 tahun penjara dijatuhkan kepadanya pada Desember 1997 di Pretoria, Afrika Selatan." },
  { cat: "kutipan", text: "Ia berkata, “Saya tidak pernah membunuh siapa pun,” kepada wartawan di luar ruang sidang pengadilan itu." },
  { cat: "nama-panjang", text: "John Reginald Halliday Christie tinggal di nomor 10 Rillington Place, Notting Hill, London." },
  { cat: "teknologi", text: "SSD NVMe mengakses penyimpanan kilat melalui hingga enam puluh empat ribu antrian perintah paralel PCIe yang sangat lebar itu." },
  { cat: "sejarah-panjang", text: "Pada 19 April 1995 Timothy McVeigh meledakkan bom truk seberat dua ton di depan Gedung Federal Alfred P. Murrah di Oklahoma City." },
  { cat: "pasif", text: "Jasad korban ditemukan polisi terkubur di taman belakang rumah sewaannya pada Maret 1953 oleh tim penyidik setempat." },
  { cat: "anak-kalimat-banyak", text: "Meskipun bukti forensiknya diperdebatkan para ahli, juri tetap memvonisnya bersalah karena kesaksian saksi mata yang sangat kuat itu." },
  { cat: "angka-desimal", text: "Harga karcis naik 3,5 persen menjadi Rp1.487.000 per orang untuk seluruh penumpang dewasa pada musim liburan kali ini." },
  { cat: "tanya-dalam-narasi", text: "Apakah ia benar-benar tidak bersalah? Pertanyaan itu menghantui keluarga korban selama persidangan berlangsung bertahun-tahun kemudian." },
  { cat: "institusi", text: "Mahkamah Agung California membatalkan hukuman mati Peterson karena kesalahan seleksi juri dalam persidangan di pengadilan tinggi negara bagian itu." },
  { cat: "rantai-sifat", text: "Kompleks penjara sangat terpencil di Arktik Rusia itu menjadi rumah barunya menjalani sisa hidupnya tanpa pembebasan bersyarat apa pun." },
  { cat: "daftar-pendek", text: "Ia ditangkap, diadili, lalu divonis mati oleh pengadilan federal Amerika Serikat pada tahun berikutnya." },
  { cat: "dramatis-pendek", text: "Tujuh puluh tujuh orang tewas." },
  { cat: "teknologi-panjang", text: "Proyektil cahaya yang dipancarkan magnetron kemudian diserap oleh molekul air di dalam makanan sehingga putaran molekuler yang sangat cepat itu menghasilkan kalor gesekan internal yang memanaskan seluruh volume makanan secara serentak dalam hitungan detik saja di dapur rumah penggunanya." },
  { cat: "singkatan", text: "Dr. Ahmad memeriksa jenazah korban di RSUD Dr. Soetomo Surabaya pada pagi hari setelah penemuan mayat di TKP." },
  { cat: "kutipan-lurus", text: "“Saya tidak bersalah,” katanya kepada wartawan sesudah dakwaan dibacakan di ruang sidang pengadilan negeri setempat." },
];

interface Metrics { chunks: number; dangling: number; tooLong: number; tooShort: number; reconOk: boolean }
function metrics(chunks: string[], norm: string): Metrics {
  const m: Metrics = { chunks: chunks.length, dangling: 0, tooLong: 0, tooShort: 0, reconOk: chunks.join(" ") === norm };
  chunks.forEach((c, i) => {
    const words = c.split(/\s+/).filter(Boolean);
    if (i < chunks.length - 1 && DANGLING.has(core(words[words.length - 1] ?? ""))) m.dangling++;
    if (words.length > 16) m.tooLong++;
    if (words.length < 4) m.tooShort++;
  });
  return m;
}

let fails = 0;
const sum = { old: { dangling: 0, tooLong: 0, tooShort: 0, chunks: 0 }, new: { dangling: 0, tooLong: 0, tooShort: 0, chunks: 0 } };
for (const [idx, c] of CASES.entries()) {
  const norm = c.text.split(/\s+/).filter(Boolean).join(" ");
  const oldC = oldCaptionChunks([c.text]);
  const newC = segmentSentence(c.text);
  const mo = metrics(oldC, norm);
  const mn = metrics(newC, norm);
  for (const k of ["dangling", "tooLong", "tooShort", "chunks"] as const) {
    sum.old[k] += mo[k]; sum.new[k] += mn[k];
  }
  if (!mn.reconOk) { fails++; console.log(`REKONSTRUKSI GAGAL #${idx + 1} ${c.cat}`); }
  if (mn.dangling > 0) { fails++; console.log(`DANGLING BARU #${idx + 1} ${c.cat}: ${JSON.stringify(newC)}`); }
  console.log(`#${idx + 1} [${c.cat}]`);
  console.log(`  LAMA (${mo.chunks} chunk, dangling=${mo.dangling}, >16=${mo.tooLong}, <4=${mo.tooShort}): ${JSON.stringify(oldC)}`);
  console.log(`  BARU (${mn.chunks} chunk, dangling=${mn.dangling}, >16=${mn.tooLong}, <4=${mn.tooShort}): ${JSON.stringify(newC)}`);
}
console.log(`\nRINGKASAN ${CASES.length} kasus:`);
console.log(`  LAMA: chunk=${sum.old.chunks} dangling=${sum.old.dangling} >16kata=${sum.old.tooLong} <4kata=${sum.old.tooShort}`);
console.log(`  BARU: chunk=${sum.new.chunks} dangling=${sum.new.dangling} >16kata=${sum.new.tooLong} <4kata=${sum.new.tooShort}`);
console.log(fails === 0 ? "EVAL LULUS — rekonstruksi utuh & tanpa chunk menggantung pada semua kasus." : `EVAL GAGAL (${fails})`);
process.exit(fails ? 1 : 0);
