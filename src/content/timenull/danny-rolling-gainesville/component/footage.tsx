import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/danny-harold-rolling.png";
import photo2 from "../assets/photos/gainesville-florida.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "dannyHaroldRolling": {
    photo: { src: assetUrl(photo1), credit: "Danny Rolling", license: "CC BY-SA 3.0", position: "center 18%" },
    label: "TOKOH · DANNY HAROLD ROLLING",
    note: "Pembunuh Gainesville lima mahasiswa Florida yang dieksekusi kursi listrik pada 2006 setelah mengaku bersalah penuh.",
    ready: true,
  },
  "gainesvilleFlorida": {
    photo: { src: assetUrl(photo2), credit: "Michael Rivera", license: "CC BY-SA 4.0", position: "center 50%" },
    label: "ARSIP · GAINESVILLE, FLORIDA",
    note: "Kota universitas tempat Rolling membunuh lima mahasiswa dalam apartemen-apartemen mereka selama tiga hari Agustus 1990.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "dannyHaroldRolling",
  "bab-1": "gainesvilleFlorida",
  "bab-2": "gainesvilleFlorida",
  "bab-3": "dannyHaroldRolling",
  "bab-4": "dannyHaroldRolling",
  "vonis": "dannyHaroldRolling",
  "sesudahnya": "gainesvilleFlorida"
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
