import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/yuyun.jpg";
import photo2 from "../assets/photos/eka.jpg";
import photo3 from "../assets/photos/tujuh-pelaku-dewasa.webp";
import photo4 from "../assets/photos/desa-kasie-kasubun-bengkulu-utara.png";
import photo5 from "../assets/photos/perkebunan-sawit-lokasi-penemuan.jpg";
import photo6 from "../assets/photos/putusan-pengadilan-bengkulu.jpg";
import photo7 from "../assets/photos/kunjungan-presiden-ke-lokasi.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "yuyun": {
    photo: { src: assetUrl(photo1), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · YUYUN",
    note: "Siswi SMP asal Bengkulu Utara yang ditemukan tewas 2016.",
    ready: true,
  },
  "eka": {
    photo: { src: assetUrl(photo2), credit: "bengkulu.antaranews.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · EKA",
    note: "Sahabat Yuyun yang ditemukan tewas di lokasi yang sama.",
    ready: true,
  },
  "tujuhPelakuDewasa": {
    photo: { src: assetUrl(photo3), credit: "batam.tribunnews.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · TUJUH PELAKU DEWASA",
    note: "Divonis atas pembunuhan & kekerasan seksual menurut putusan pengadilan.",
    ready: true,
  },
  "desaKasieKasubunBengkuluUtara": {
    photo: { src: assetUrl(photo4), credit: "en.wikipedia.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · DESA KASIE KASUBUN, BENGKULU UTARA",
    note: "Desa asal Yuyun & Eka; titik mereka terakhir terlihat.",
    ready: true,
  },
  "perkebunanSawitLokasiPenemuan": {
    photo: { src: assetUrl(photo5), credit: "bengkuluekspress.disway.id", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PERKEBUNAN SAWIT LOKASI PENEMUAN",
    note: "Tempat jasad kedua korban ditemukan, Mei 2016.",
    ready: true,
  },
  "putusanPengadilanBengkulu": {
    photo: { src: assetUrl(photo6), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PUTUSAN PENGADILAN BENGKULU",
    note: "Vonis para pelaku termasuk hukuman mati.",
    ready: true,
  },
  "kunjunganPresidenKeLokasi": {
    photo: { src: assetUrl(photo7), credit: "setkab.go.id", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · KUNJUNGAN PRESIDEN KE LOKASI",
    note: "Presiden Jokowi meninjau langsung & memerintahkan penegakan hukum.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "yuyun",
  "bab-1": "eka",
  "bab-2": "tujuhPelakuDewasa",
  "bab-3": "desaKasieKasubunBengkuluUtara",
  "bab-4": "perkebunanSawitLokasiPenemuan",
  "bab-5": "putusanPengadilanBengkulu",
  "vonis": "kunjunganPresidenKeLokasi",
  "sesudahnya": "yuyun"
};

export function pickFootage(_c: CaseSeed, chapter: Chapter, salt = 0, chapterId?: string): FootagePick {
  const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  for (const cue of chapter.cues ?? []) {
    const want = norm(cue.asset.label);
    if (!want) continue;
    for (const v of Object.values(PHOTOS)) {
      const lab = norm(v.label.replace(/^(TOKOH|ARSIP)\s*·\s*/, ""));
      if (lab && (lab === want || lab.includes(want) || want.includes(lab))) return v;
    }
  }
  const key = chapterId ?? chapter.id;
  const mapped = BY_CHAPTER[key];
  if (mapped) return PHOTOS[mapped];
  const keys = Object.keys(PHOTOS) as Array<keyof typeof PHOTOS>;
  return PHOTOS[keys[Math.abs(salt) % keys.length]];
}

export function Footage({ c, chapter, chapterId, salt = 0, ...rest }: FootageProps) {
  const pick = pickFootage(c, chapter, salt, chapterId);
  return <TNFootagePlate {...rest} slug={c.slug} chapterId={chapterId ?? chapter.id} photo={pick.photo} label={pick.label} note={pick.note}
      filename={`src/content/timenull/${c.slug}/assets/${chapterId ?? chapter.id}.mp4`} />;
}
