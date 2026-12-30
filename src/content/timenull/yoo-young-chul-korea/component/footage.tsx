import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/yoo-young-chul.jpg";
import photo2 from "../assets/photos/korban-seoul.jpg";
import photo3 from "../assets/photos/seoul-korea-selatan.jpg";
import photo4 from "../assets/photos/vonis-mati-2005.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "yooYoungChul": {
    photo: { src: assetUrl(photo1), credit: "allthatsinteresting.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · YOO YOUNG-CHUL",
    note: "Terpidana 20 pembunuhan Seoul yang dieksekusi pada 2005.",
    ready: true,
  },
  "korbanSeoul": {
    photo: { src: assetUrl(photo2), credit: "www.starnewskorea.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KORBAN SEOUL",
    note: "Dua puluh warga Seoul yang dibunuh Yoo antara 2003 dan 2004 di ibu kota Korea.",
    ready: true,
  },
  "seoulKoreaSelatan": {
    photo: { src: assetUrl(photo3), credit: "ru.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · SEOUL, KOREA SELATAN",
    note: "Ibu kota tempat Yoo membunuh dua puluh korbannya selama sepuluh bulan pada 2003–04.",
    ready: true,
  },
  "vonisMati2005": {
    photo: { src: assetUrl(photo4), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · VONIS MATI 2005",
    note: "Putusan pengadilan Seoul yang diikuti eksekusi Yoo pada Juni 2005.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "yooYoungChul",
  "bab-1": "korbanSeoul",
  "bab-2": "seoulKoreaSelatan",
  "bab-3": "vonisMati2005",
  "bab-4": "yooYoungChul",
  "vonis": "korbanSeoul",
  "sesudahnya": "seoulKoreaSelatan"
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
