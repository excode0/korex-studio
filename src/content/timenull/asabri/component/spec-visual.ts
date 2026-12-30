import type { SceneSpec } from "../../../../lib/director";

const base = (s: SceneSpec): SceneSpec => s;

export const ASABRI_SPECS: Record<string, SceneSpec> = {
  prolog: base({
    objective: "Membuka kasus dengan kontras: dana prajurit diputar berisiko, kerugian Rp22,78 T, 12 inkrah tetapi pemulihan kecil.",
    subject: "Gedung Asabri Jakarta dan tiga kalimat hook kasus Asabri",
    action: "Plat foto gedung masuk perlahan; tiga kalimat hook muncul berurutan di atas garis waktu 2012—2025",
    emotion: "Formal, berat, menuntut perhatian",
    medium: "real-photography-moments", composition: "fullbleed-doc", camera: "slow-push",
    motionEvents: ["photo-plate-in", "hook-reveal", "timeline-strip"],
    transitionIn: "fade-from-black", transitionOut: "dip-to-black",
  }),
  "bab-1": base({
    objective: "Menunjukkan mandat dana peserta dan temuan BPK tentang penempatan berisiko tinggi yang melanggar hukum.",
    subject: "Kartu aliran dana peserta dan foto konteks Bursa Efek Indonesia",
    action: "Kartu dana masuk; baris peserta, iuran, dan risiko muncul; stempel penempatan melanggar hukum menghantam; foto bursa masuk sebagai konteks pasar modal",
    emotion: "Formal dan dingin",
    medium: "motion-graphic", composition: "mixed-media", camera: "static",
    motionEvents: ["paper-slide-in", "data-row-reveal", "stamp-slam", "photo-plate-in"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-2": base({
    objective: "Menyajikan permintaan audit Kejagung, hitungan BPK Rp22,78 T, dan sidang pertama delapan terdakwa.",
    subject: "Kartu visualisasi audit BPK dan strip delapan didakwa, tujuh hadir",
    action: "Kartu audit masuk; angka kerugian muncul; baris diminta, diserahkan, diumumkan muncul; strip sidang pertama naik di bawah",
    emotion: "Prosedural dan tegang",
    medium: "motion-graphic", composition: "archival-sequence", camera: "static",
    motionEvents: ["paper-slide-in", "big-stat-reveal", "data-row-reveal", "fact-strip-in"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-3": base({
    objective: "Menyampaikan amar PN Tipikor Januari 2022 dan pidana nihil Heru Hidayat dengan uang pengganti Rp12,643 T.",
    subject: "Kartu amar tingkat pertama tujuh terdakwa beserta istilah",
    action: "Kartu amar masuk; tujuh baris vonis muncul berurutan; baris Heru menyala merah sebagai nihil",
    emotion: "Tegas dan berjenjang",
    medium: "motion-graphic", composition: "archival-sequence", camera: "static",
    motionEvents: ["paper-slide-in", "verdict-row-reveal", "nihil-highlight"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-4": base({
    objective: "Menunjukkan perubahan vonis di PT DKI Jakarta dan memisahkan laporan kasasi satu sumber.",
    subject: "Kartu perubahan vonis PN ke PT DKI untuk enam terdakwa",
    action: "Kartu perubahan masuk; enam baris panah muncul; baris naik menyala merah; catatan jurnal 19 tahun masuk terakhir",
    emotion: "Bergerak dan tidak simetris",
    medium: "motion-graphic", composition: "archival-sequence", camera: "static",
    motionEvents: ["paper-slide-in", "shift-row-reveal", "footnote-reveal"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-5": base({
    objective: "Menyampaikan pidana nihil Benny, penguatan banding, dan status 12 terpidana inkrah per Juli 2025.",
    subject: "Kartu status hukum nihil Benny dan Heru serta metrik inkrah",
    action: "Kartu status masuk; blok Benny lalu Heru muncul; metrik 12 inkrah dan Rp19,97 T naik; catatan realisasi kecil menutup",
    emotion: "Final tetapi belum pulih",
    medium: "motion-graphic", composition: "archival-sequence", camera: "static",
    motionEvents: ["paper-slide-in", "status-reveal", "metric-reveal"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  vonis: base({
    objective: "Meringkas amar terakhir yang terdokumentasi dan membedakan kerugian BPK dari uang pengganti.",
    subject: "Kartu ringkasan amar empat direktur dan dua nihil",
    action: "Kartu amar masuk; enam baris muncul; stempel inkrah turun; catatan perbedaan Rp22,78 T dan Rp19,97 T menutup",
    emotion: "Final dan berat",
    medium: "motion-graphic", composition: "archival-sequence", camera: "static",
    motionEvents: ["paper-slide-in", "verdict-reveal", "stamp-slam"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  sesudahnya: base({
    objective: "Menutup dengan pemaparan pemulihan di DPR dan realisasi uang pengganti yang baru sebagian kecil.",
    subject: "Gedung Asabri dan tiga metrik pemulihan",
    action: "Foto gedung masuk pelan; judul dan blok rapat DPR muncul; tiga metrik kerugian, uang pengganti, realisasi naik berurutan",
    emotion: "Sunyi dan belum selesai",
    medium: "real-photography-moments", composition: "fullbleed-doc", camera: "slow-push",
    motionEvents: ["photo-plate-in", "title-reveal", "metric-strip-in"],
    transitionIn: "dip-to-black", transitionOut: "fade-to-black",
  }),
};

export const SPECS = ASABRI_SPECS;
