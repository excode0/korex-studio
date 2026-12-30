import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/ivan-milat.jpg";
import photo2 from "../assets/photos/hutan-belangalo.jpg";
import photo3 from "../assets/photos/belangalo-new-south-wales.jpg";
import photo4 from "../assets/photos/vonis-tujuh-pembunuhan-1996.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "ivanMilat": {
    photo: { src: assetUrl(photo1), credit: "www.bendigoadvertiser.com.au", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · IVAN MILAT",
    note: "Terpidana tujuh pembunuhan backpacker Belangalo yang wafat di penjara Australia pada 2019.",
    ready: true,
  },
  "hutanBelangalo": {
    photo: { src: assetUrl(photo2), credit: "www.foxnews.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · HUTAN BELANGALO",
    note: "Hutan NSW tempat jasad tujuh korban backpacker Milat ditemukan berkubur dangkal 1993–94.",
    ready: true,
  },
  "belangaloNewSouthWales": {
    photo: { src: assetUrl(photo3), credit: "neilswainston.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · BELANGALO, NEW SOUTH WALES",
    note: "Hutan tempat Milat membunuh dan mengubur tujuh korban backpackernya antara 1989 dan 1993.",
    ready: true,
  },
  "vonisTujuhPembunuhan1996": {
    photo: { src: assetUrl(photo4), credit: "www.dailymail.co.uk", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · VONIS TUJUH PEMBUNUHAN 1996",
    note: "Putusan pengadilan NSW atas ketujuh dakwaan pembunuhan backpacker Milat.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "ivanMilat",
  "bab-1": "hutanBelangalo",
  "bab-2": "belangaloNewSouthWales",
  "bab-3": "vonisTujuhPembunuhan1996",
  "bab-4": "ivanMilat",
  "vonis": "hutanBelangalo",
  "sesudahnya": "belangaloNewSouthWales"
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
