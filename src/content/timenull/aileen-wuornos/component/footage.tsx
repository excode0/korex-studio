import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/aileen-wuornos.jpg";
import photo2 from "../assets/photos/jalan-raya-florida.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "aileenWuornos": {
    photo: { src: assetUrl(photo1), credit: "Florida Department of Corrections", license: "Public domain", position: "center 18%" },
    label: "TOKOH · AILEEN WUORNOS",
    note: "Terpidana mati Florida yang mengaku membunuh 7 pria pada 1989–90.",
    ready: true,
  },
  "jalanRayaFlorida": {
    photo: { src: assetUrl(photo2), credit: "H. Zell", license: "CC BY-SA 3.0", position: "center 50%" },
    label: "ARSIP · JALAN RAYA FLORIDA",
    note: "Rute truk dan motel tempat rangkaian pembunuhan 1989–1990 terjadi.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "aileenWuornos",
  "bab-1": "jalanRayaFlorida",
  "bab-2": "aileenWuornos",
  "bab-3": "aileenWuornos",
  "bab-4": "aileenWuornos",
  "vonis": "jalanRayaFlorida",
  "sesudahnya": "aileenWuornos"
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
