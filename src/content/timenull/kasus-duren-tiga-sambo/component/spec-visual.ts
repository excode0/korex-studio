import type { SceneSpec } from "../../../../lib/director";

/**
 * SPESIFIKASI VISUAL BESPOKE — Kasus Duren Tiga (editorial-6.0, mengikuti story.md).
 * Refactor visual: footage/foto arsip berlisensi + ilustrasi SVG penjelas (denah abstrak,
 * peta skematis, ikon CCTV/DVR, timeline, kartu data) + tipografi. Tidak ada rekonstruksi
 * penembakan atau dugaan pelecehan; tidak ada tampilan CCTV fiktif.
 */
const base = (s: SceneSpec): SceneSpec => s;

export const SAMBO_SPECS: Record<string, SceneSpec> = {
  prolog: base({
    objective: "Membuka kontradiksi: seorang polisi tewas di rumah dinas atasannya, versi baku tembak terdengar sederhana, lalu muncul pertanyaan kenapa ceritanya berubah.",
    subject: "Foto arsip kawasan Duren Tiga, denah abstrak rumah, pin lokasi DUREN TIGA, dan teks BAKU TEMBAK?",
    action: "Foto masuk halus; denah abstrak dan pin digambar bertahap; kalimat hook muncul mengikuti VO; tanda tanya bertahan; ditutup pertanyaan LALU, MENGAPA VERSINYA BERUBAH?",
    emotion: "Curiga dan penasaran",
    medium: "real-photography-moments", composition: "fullbleed-doc", camera: "slow-push",
    motionEvents: ["photo-fade-in", "abstract-house-plan-draw", "hook-text-reveal", "final-question"],
    transitionIn: "fade-from-black", transitionOut: "dip-to-black",
  }),
  "bab-1": base({
    objective: "Memperkenalkan Yosua, perjalanan Magelang–Jakarta, serta klaim Putri yang ditutup status pengadilan.",
    subject: "Foto arsip Yosua, kartu identitas, foto arsip Magelang, peta skematis Magelang–Jakarta, foto Putri sidang vonis berlabel TERDAKWA",
    action: "Kartu identitas Yosua muncul; foto Magelang dan rute peta digambar saat narasi Magelang; kartu KLAIM dan stempel TIDAK DAPAT DIBUKTIKAN MENURUT HUKUM muncul saat klaim disebut",
    emotion: "Dokumenter, empatik, tidak dramatis",
    medium: "real-photography-moments", composition: "archival-sequence", camera: "static",
    motionEvents: ["identity-card-in", "route-map-draw", "claim-card-in", "claim-stamp"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-2": base({
    objective: "Memisahkan dakwaan jaksa dan temuan pengadilan tentang kejadian 8 Juli 2022 tanpa rekonstruksi kekerasan.",
    subject: "Foto arsip Kompleks Polri Duren Tiga, diagram ruang tamu abstrak, kartu dakwaan, kartu putusan pengadilan",
    action: "Foto lokasi masuk; diagram ruang tamu abstrak digambar; kartu dakwaan muncul saat dakwaan; kartu putusan muncul saat temuan pengadilan; teaser cerita publik berbeda muncul di akhir",
    emotion: "Tegang tertahan",
    medium: "real-photography-moments", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["photo-enter", "room-diagram-draw", "indictment-card", "court-finding-card", "teaser-in"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-3": base({
    objective: "Menunjukkan versi awal polisi 11 Juli 2022 dan fakta penggantian DVR CCTV 9 Juli yang dinyatakan pengadilan.",
    subject: "Kartu versi awal polisi, ikon kamera dan DVR SVG, kartu fakta penggantian DVR",
    action: "Kartu versi awal muncul dengan tiga klaim; kartu bergeser saat Namun; panel DVR muncul dengan ikon CCTV; tanggal 9 Juli muncul saat disebut",
    emotion: "Kepercayaan yang retak",
    medium: "motion-graphic", composition: "archival-sequence", camera: "static",
    motionEvents: ["version-rows-stagger", "version-card-shift", "cctv-diagram-draw", "dvr-date-reveal"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-4": base({
    objective: "Memperlihatkan tujuh titik peristiwa 12 Juli–9 Agustus 2022 dan titik balik perubahan keterangan Eliezer.",
    subject: "Timeline data-driven 7 titik dan kartu detail yang berganti sesuai frame (tekanan, titik balik, Eliezer, Kapolri)",
    action: "Node timeline muncul berurutan sesuai kata kunci VO; panel kanan berganti dari tekanan ke titik balik, keterangan Eliezer berubah, lalu kutipan tidak ada baku tembak",
    emotion: "Tekanan meningkat lalu memuncak di titik balik",
    medium: "motion-graphic", composition: "mixed-media", camera: "static",
    motionEvents: ["timeline-nodes-stagger", "line-draw", "detail-card-switch", "banner-tidak-ada-baku-tembak"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-5": base({
    objective: "Menyampaikan temuan forensik 22 Agustus 2022, dua keterangan yang bertentangan, dan putusan tingkat pertama.",
    subject: "Kartu forensik 5/4/1, dua kolom testimoni, kartu putusan PN Jakarta Selatan HUKUMAN MATI",
    action: "Angka forensik muncul satu per satu; kartu forensik memudar saat masuk persidangan; dua kolom Sambo/Eliezer muncul; kartu HUKUMAN MATI muncul saat vonis disebut",
    emotion: "Faktual lalu berat",
    medium: "motion-graphic", composition: "archival-sequence", camera: "static",
    motionEvents: ["forensic-numbers-stagger", "forensic-fade", "testimony-columns", "verdict-card"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  vonis: base({
    objective: "Menyampaikan perubahan hukuman di tingkat kasasi MA 8 Agustus 2023 sebagai kartu putusan yang terukur.",
    subject: "Kartu identitas arsip Ferdy Sambo dan lima kartu putusan kasasi MA",
    action: "Kartu putusan muncul stagger; baris Sambo disorot saat seumur hidup disebut; baris lain muncul sesuai nama",
    emotion: "Final dan formal",
    medium: "real-photography-moments", composition: "archival-sequence", camera: "static",
    motionEvents: ["id-card-in", "verdict-cards-stagger", "sambo-row-highlight"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  sesudahnya: base({
    objective: "Menutup dengan catatan enam mantan anak buah Sambo lalu mengembalikan fokus ke nama Yosua.",
    subject: "Kartu catatan perintangan penyidikan, foto arsip Yosua, nama lengkap, dan 27 TAHUN",
    action: "Kartu catatan 6 muncul lalu memudar; foto Yosua masuk perlahan dengan slow zoom; nama dan 27 TAHUN muncul; fade to black",
    emotion: "Hening dan hormat",
    medium: "real-photography-moments", composition: "fullbleed-doc", camera: "slow-push",
    motionEvents: ["note-card-in", "note-fade", "photo-enter", "name-reveal", "fade-to-black"],
    transitionIn: "dip-to-black", transitionOut: "fade-to-black",
  }),
};

export const SPECS = SAMBO_SPECS;
