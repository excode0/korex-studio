import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/david-ozora.jpg";
import photo2 from "../assets/photos/mario-dandy-satriyo.jpg";
import photo3 from "../assets/photos/shane-lukas.webp";
import photo4 from "../assets/photos/agnes-gracia.jpg";
import photo5 from "../assets/photos/pesanggrahan-jakarta-selatan.jpg";
import photo6 from "../assets/photos/pengadilan-negeri-jakarta-selatan.jpg";
import photo7 from "../assets/photos/video-penganiayaan.jpg";
import photo8 from "../assets/photos/visum-david-ozora.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "davidOzora": {
    photo: { src: assetUrl(photo1), credit: "news.okezone.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · DAVID OZORA",
    note: "Remaja 17 tahun yang dianiaya berat; menjadi simbol keadilan publik.",
    ready: true,
  },
  "marioDandySatriyo": {
    photo: { src: assetUrl(photo2), credit: "www.jawapos.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · MARIO DANDY SATRIYO",
    note: "Pelaku utama penganiayaan; divonis PN Jakarta Selatan.",
    ready: true,
  },
  "shaneLukas": {
    photo: { src: assetUrl(photo3), credit: "www.jatimnetwork.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SHANE LUKAS",
    note: "Ikut serta dalam penganiayaan; divonis pengadilan anak.",
    ready: true,
  },
  "agnesGracia": {
    photo: { src: assetUrl(photo4), credit: "www.viva.co.id", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · AGNES GRACIA",
    note: "Perempuan anak yang divonis turut serta mendorong kejadian.",
    ready: true,
  },
  "pesanggrahanJakartaSelatan": {
    photo: { src: assetUrl(photo5), credit: "p2k.stekom.ac.id", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PESANGGRAHAN, JAKARTA SELATAN",
    note: "Lokasi penganiayaan David Ozora, 20 Februari 2023.",
    ready: true,
  },
  "pengadilanNegeriJakartaSelatan": {
    photo: { src: assetUrl(photo6), credit: "en.tempo.co", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PENGADILAN NEGERI JAKARTA SELATAN",
    note: "Tempat vonis Mario Dandy (12 tahun, 2023).",
    ready: true,
  },
  "videoPenganiayaan": {
    photo: { src: assetUrl(photo7), credit: "www.tribunnewswiki.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · VIDEO PENGANIAYAAN",
    note: "Rekaman yang disebar dan menjadi bukti publik awal.",
    ready: true,
  },
  "visumDavidOzora": {
    photo: { src: assetUrl(photo8), credit: "pon.antaranews.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · VISUM DAVID OZORA",
    note: "Bukti medis cedera berat & koma panjang.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "visumDavidOzora",
  "bab-1": "marioDandySatriyo",
  "bab-2": "shaneLukas",
  "bab-3": "agnesGracia",
  "bab-4": "pesanggrahanJakartaSelatan",
  "vonis": "pengadilanNegeriJakartaSelatan",
  "sesudahnya": "videoPenganiayaan"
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
