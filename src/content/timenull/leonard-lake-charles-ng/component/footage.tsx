import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/charles-ng.jpg";
import photo2 from "../assets/photos/leonard-lake.jpg";
import photo3 from "../assets/photos/wilseyville-calaveras-county.jpg";
import photo4 from "../assets/photos/penggalian-properti-lake.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "charlesNg": {
    photo: { src: assetUrl(photo1), credit: "allthatsinteresting.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · CHARLES NG",
    note: "Terpidana seumur hidup Kanada atas kejahatan rangkaian kabin Calaveras 1983–85.",
    ready: true,
  },
  "leonardLake": {
    photo: { src: assetUrl(photo2), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · LEONARD LAKE",
    note: "Rekan Ng yang wafat 1985 setelah menelan sianida saat ditangkap.",
    ready: true,
  },
  "wilseyvilleCalaverasCounty": {
    photo: { src: assetUrl(photo3), credit: "medium.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · WILSEYVILLE, CALAVERAS COUNTY",
    note: "Lahan Lake tempat belasan korban ditemukan terkubur pada 1985.",
    ready: true,
  },
  "penggalianPropertiLake": {
    photo: { src: assetUrl(photo4), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PENGGALIAN PROPERTI LAKE",
    note: "Penemuan sisa korban di lahan Wilseyville setelah penangkapan Juni 1985.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "charlesNg",
  "bab-1": "leonardLake",
  "bab-2": "wilseyvilleCalaverasCounty",
  "bab-3": "penggalianPropertiLake",
  "bab-4": "charlesNg",
  "vonis": "leonardLake",
  "sesudahnya": "wilseyvilleCalaverasCounty"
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
