import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/nannie-doss.jpg";
import photo2 from "../assets/photos/korban-keluarga-doss.jpg";
import photo3 from "../assets/photos/alabama-dan-oklahoma.jpg";
import photo4 from "../assets/photos/otopsi-arsenik-1953.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "nannieDoss": {
    photo: { src: assetUrl(photo1), credit: "www.thefamouspeople.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · NANNIE DOSS",
    note: "Terpidana mati Oklahoma yang mengaku 11 pembunuhan keluarga, dieksekusi 1954.",
    ready: true,
  },
  "korbanKeluargaDoss": {
    photo: { src: assetUrl(photo2), credit: "www.thefamouspeople.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KORBAN KELUARGA DOSS",
    note: "Suami, anak, ibu, dan kerabat yang tewas keracunan arsenik menurut pengakuannya.",
    ready: true,
  },
  "alabamaDanOklahoma": {
    photo: { src: assetUrl(photo3), credit: "encyclopediaofalabama.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · ALABAMA DAN OKLAHOMA",
    note: "Wilayah tempat rangkaian keracunan keluarga Doss terjadi selama puluhan tahun.",
    ready: true,
  },
  "otopsiArsenik1953": {
    photo: { src: assetUrl(photo4), credit: "www.foundagrave.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · OTOPSI ARSENIK 1953",
    note: "Penemuan arsenik pada jenazah suami terakhir yang memicu penangkapan Doss.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "nannieDoss",
  "bab-1": "korbanKeluargaDoss",
  "bab-2": "alabamaDanOklahoma",
  "bab-3": "otopsiArsenik1953",
  "bab-4": "nannieDoss",
  "vonis": "korbanKeluargaDoss",
  "sesudahnya": "alabamaDanOklahoma"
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
