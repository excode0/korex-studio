import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/lonnie-franklin-jr.jpg";
import photo2 from "../assets/photos/dna-keluarga-franklin.jpg";
import photo3 from "../assets/photos/los-angeles-selatan-california.jpg";
import photo4 from "../assets/photos/vonis-sepuluh-pembunuhan.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "lonnieFranklinJr": {
    photo: { src: assetUrl(photo1), credit: "www.dominiquediprima.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · LONNIE FRANKLIN JR",
    note: "Terpidana mati Grim Sleeper atas sepuluh pembunuhan Los Angeles yang wafat di death row 2020.",
    ready: true,
  },
  "dnaKeluargaFranklin": {
    photo: { src: assetUrl(photo2), credit: "www.vibe.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · DNA KELUARGA FRANKLIN",
    note: "Bukti keturunan yang mengarah penyidik Los Angeles kepada Franklin pada 2010.",
    ready: true,
  },
  "losAngelesSelatanCalifornia": {
    photo: { src: assetUrl(photo3), credit: "www.bigstockphoto.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · LOS ANGELES SELATAN, CALIFORNIA",
    note: "Kawasan tempat Franklin membuang jasad korbannya antara 1985 dan 2007 di gang-gang kota.",
    ready: true,
  },
  "vonisSepuluhPembunuhan": {
    photo: { src: assetUrl(photo4), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · VONIS SEPULUH PEMBUNUHAN",
    note: "Putusan pengadilan California 2016 atas kesepuluh dakwaan Franklin.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "lonnieFranklinJr",
  "bab-1": "dnaKeluargaFranklin",
  "bab-2": "losAngelesSelatanCalifornia",
  "bab-3": "vonisSepuluhPembunuhan",
  "bab-4": "lonnieFranklinJr",
  "vonis": "dnaKeluargaFranklin",
  "sesudahnya": "losAngelesSelatanCalifornia"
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
