import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/alexander-pichushkin.jpg";
import photo2 from "../assets/photos/papan-catur-64-klaim.jpg";
import photo3 from "../assets/photos/moskow-rusia.jpg";
import photo4 from "../assets/photos/vonis-48-pembunuhan-2007.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "alexanderPichushkin": {
    photo: { src: assetUrl(photo1), credit: "www.grunge.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · ALEXANDER PICHUSHKIN",
    note: "Pembunuh papan catur Moskow terpidana 48 pembunuhan yang menjalani seumur hidup di Arktik Rusia.",
    ready: true,
  },
  "papanCatur64Klaim": {
    photo: { src: assetUrl(photo2), credit: "murderpedia.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PAPAN CATUR 64 KLAIM",
    note: "Target enam puluh empat kotak catur yang diklaim Pichushkin ingin diisinya dengan korbannya sendiri.",
    ready: true,
  },
  "moskowRusia": {
    photo: { src: assetUrl(photo3), credit: "www.mamba.ru", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · MOSKOW, RUSIA",
    note: "Ibu kota tempat Pichushkin membunuh empat puluh delapan korbannya antara 1992 dan 2006 sebelum ditangkap.",
    ready: true,
  },
  "vonis48Pembunuhan2007": {
    photo: { src: assetUrl(photo4), credit: "ch.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · VONIS 48 PEMBUNUHAN 2007",
    note: "Putusan pengadilan Rusia atas empat puluh delapan dakwaan Pichushkin dengan seumur hidup.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "alexanderPichushkin",
  "bab-1": "papanCatur64Klaim",
  "bab-2": "moskowRusia",
  "bab-3": "vonis48Pembunuhan2007",
  "bab-4": "alexanderPichushkin",
  "vonis": "papanCatur64Klaim",
  "sesudahnya": "moskowRusia"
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
