import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/anatoly-onoprienko.jpg";
import photo2 from "../assets/photos/korban-ukraina-1989-96.jpg";
import photo3 from "../assets/photos/ukraina-pasca-soviet.jpg";
import photo4 from "../assets/photos/vonis-52-pembunuhan-1999.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "anatolyOnoprienko": {
    photo: { src: assetUrl(photo1), credit: "www.thefamouspeople.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · ANATOLY ONOPRIENKO",
    note: "Terpidana 52 pembunuhan Ukraina yang wafat di penjara seumur hidup pada 2013.",
    ready: true,
  },
  "korbanUkraina198996": {
    photo: { src: assetUrl(photo2), credit: "www.peoples.ru", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KORBAN UKRAINA 1989–96",
    note: "Lima puluh dua orang Ukraina korban Onoprienko termasuk sembilan anak selama tujuh tahun aksinya.",
    ready: true,
  },
  "ukrainaPascaSoviet": {
    photo: { src: assetUrl(photo3), credit: "www.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · UKRAINA PASCA-SOVIET",
    note: "Negara tempat Onoprienko membunuh lima puluh dua korbannya selama kekacauan awal 1990-an.",
    ready: true,
  },
  "vonis52Pembunuhan1999": {
    photo: { src: assetUrl(photo4), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · VONIS 52 PEMBUNUHAN 1999",
    note: "Putusan pengadilan Ukraina atas lima puluh dua dakwaan pembunuhan Onoprienko.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "anatolyOnoprienko",
  "bab-1": "korbanUkraina198996",
  "bab-2": "ukrainaPascaSoviet",
  "bab-3": "vonis52Pembunuhan1999",
  "bab-4": "anatolyOnoprienko",
  "vonis": "korbanUkraina198996",
  "sesudahnya": "ukrainaPascaSoviet"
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
