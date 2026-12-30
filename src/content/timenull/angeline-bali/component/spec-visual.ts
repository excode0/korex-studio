import type { SceneSpec } from "../../../../lib/director";

const base = (s: SceneSpec): SceneSpec => s;

export const ANGELINE_SPECS: Record<string, SceneSpec> = {
  prolog: base({
    objective: "Membuka kasus dengan satu kontras: laporan hilang, penemuan di rumah sendiri, lalu vonis seumur hidup.",
    subject: "Kawasan Sanur dan tiga kalimat hook kasus Engeline",
    action: "Plat foto Sanur masuk perlahan; tiga kalimat hook muncul berurutan di atas garis waktu 2007—2024",
    emotion: "Hening, berjarak, lalu menuntut perhatian",
    medium: "real-photography-moments", composition: "fullbleed-doc", camera: "slow-push",
    motionEvents: ["photo-plate-in", "hook-reveal", "timeline-strip"],
    transitionIn: "fade-from-black", transitionOut: "dip-to-black",
  }),
  "bab-1": base({
    objective: "Menunjukkan bahwa pengangkatan Engeline dimulai dari akta notaris tanpa penetapan pengadilan.",
    subject: "Kartu akta pengangkatan anak dan konteks kota Denpasar",
    action: "Kartu akta terangkat masuk; baris pihak, notaris, dan dasar hukum muncul; stempel tanpa penetapan menghantam miring; foto Bajra Sandhi masuk sebagai konteks kota",
    emotion: "Formal, dingin, sedikit mengganjal",
    medium: "motion-graphic", composition: "mixed-media", camera: "static",
    motionEvents: ["paper-slide-in", "data-row-reveal", "stamp-slam", "photo-plate-in"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-2": base({
    objective: "Menyajikan laporan hilang pukul 19.30 sebagai kesaksian, bukan fakta yang langsung diterima sebagai versi akhir.",
    subject: "Pantai Sanur sebagai konteks kawasan dan kutipan laporan Ketut Sutapa",
    action: "Foto Sanur bergerak pelan; panel kutipan naik; baris saran lapor ke Polsek muncul di bawahnya",
    emotion: "Cemas dan belum jelas",
    medium: "real-photography-moments", composition: "cinematic-wide", camera: "pan",
    motionEvents: ["photo-plate-in", "quote-panel-rise", "note-reveal"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-3": base({
    objective: "Menyampaikan penemuan 25 hari kemudian dan hasil autopsi tanpa menampilkan detail grafis.",
    subject: "Kartu ringkasan temuan dan autopsi di Jalan Sedap Malam No. 26",
    action: "Kartu temuan masuk; baris hari, lokasi, dan autopsi muncul; stempel Agus tersangka membentur; tiga kolom ringkas muncul di bawah",
    emotion: "Pahit, terkendali, tanpa eksploitasi",
    medium: "motion-graphic", composition: "archival-sequence", camera: "static",
    motionEvents: ["paper-slide-in", "data-row-reveal", "stamp-slam", "fact-strip-in"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-4": base({
    objective: "Memisahkan perubahan keterangan Agus sebagai allegasi tersangka dari fakta putusan.",
    subject: "Garis waktu penyidikan 10—28 Juni 2015",
    action: "Empat simpul waktu muncul berurutan; simpul 17 Juni menyala coral; stempel allegasi turun di bagian bawah",
    emotion: "Menegangkan dan penuh ketidakpastian",
    medium: "typography", composition: "typography", camera: "static",
    motionEvents: ["timeline-nodes", "active-node-glow", "stamp-slam"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-5": base({
    objective: "Menunjukkan dua meja dakwaan di sidang pertama dan membedakan dakwaan JPU dari vonis majelis.",
    subject: "Kartu ringkasan dakwaan Margriet dan Agus",
    action: "Kartu dakwaan masuk; bagian Margriet lalu Agus muncul berurutan; label tuntutan 12 tahun mengunci; catatan vonis 10 tahun masuk terakhir",
    emotion: "Prosedural dan tegang",
    medium: "motion-graphic", composition: "archival-sequence", camera: "static",
    motionEvents: ["paper-slide-in", "section-reveal", "tuntutan-lock", "footnote-reveal"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  vonis: base({
    objective: "Menyampaikan amar 29 Februari 2016 dan jalur banding-kasasi secara ringkas.",
    subject: "Kartu amar putusan dan tiga jenjang pengadilan",
    action: "Kartu amar masuk; stempel inkrah turun; dua baris vonis muncul; strip PN—PT—MA naik di bawah",
    emotion: "Final dan berat",
    medium: "motion-graphic", composition: "archival-sequence", camera: "static",
    motionEvents: ["paper-slide-in", "stamp-slam", "verdict-reveal", "appeal-strip-in"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  sesudahnya: base({
    objective: "Menutup kasus dengan kematian Margriet dan nama Engeline yang tetap tinggal.",
    subject: "Sanur senja dan blok tribute Engeline Margriet Megawe",
    action: "Foto Sanur masuk pelan; judul dan blok kematian Margriet muncul; nama Engeline, tanggal, dan kalimat penutup naik berurutan",
    emotion: "Sunyi dan mengingat",
    medium: "real-photography-moments", composition: "fullbleed-doc", camera: "slow-push",
    motionEvents: ["photo-plate-in", "title-reveal", "tribute-block-in", "date-reveal"],
    transitionIn: "dip-to-black", transitionOut: "fade-to-black",
  }),
};

export const SPECS = ANGELINE_SPECS;
