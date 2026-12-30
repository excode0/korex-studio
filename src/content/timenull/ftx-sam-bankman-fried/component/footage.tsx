import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo2 from "../assets/photos/john-j-ray-iii.jpg";
import photo3 from "../assets/photos/nassau-bahama.jpg";
import photo4 from "../assets/photos/testimoni-ellison-soal-dana-pelanggan.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "johnJRayIii": {
    photo: { src: assetUrl(photo2), credit: "U. S. House Committee on Financial Services", license: "Public domain", position: "center 18%" },
    label: "TOKOH · JOHN J. RAY III",
    note: "Menerima FTX yang bangkrut dan menyebut tata kelolanya terburuk yang pernah ia lihat.",
    ready: true,
  },
  "nassauBahama": {
    photo: { src: assetUrl(photo3), credit: "Quintin Soloviev", license: "CC BY 4.0", position: "center 50%" },
    label: "ARSIP · NASSAU, BAHAMA",
    note: "Basis FTX tempat SBF ditangkap Desember 2022.",
    ready: true,
  },
  "testimoniEllisonSoalDanaPelanggan": {
    photo: { src: assetUrl(photo4), credit: "Cointelegraph", license: "CC BY 3.0", position: "center 50%" },
    label: "ARSIP · TESTIMONI ELLISON SOAL DANA PELANGGAN",
    note: "Kesaksian bahwa dana pelanggan dipakai Alameda menurut dakwaan.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "johnJRayIii",
  "bab-1": "johnJRayIii",
  "bab-2": "nassauBahama",
  "bab-3": "testimoniEllisonSoalDanaPelanggan",
  "bab-4": "johnJRayIii",
  "bab-5": "johnJRayIii",
  "vonis": "nassauBahama",
  "sesudahnya": "testimoniEllisonSoalDanaPelanggan"
};

export function pickFootage(_c: CaseSeed, chapter: Chapter, salt = 0, chapterId?: string): FootagePick {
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
