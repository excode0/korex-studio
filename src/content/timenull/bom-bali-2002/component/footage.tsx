import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/jalan-legian-kuta.jpg";
import photo2 from "../assets/photos/ground-zero-memorial-kuta.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "jalanLegianKuta": {
    photo: { src: assetUrl(photo1), credit: "Simon_sees from Australia", license: "CC BY 2.0", position: "center 50%" },
    label: "ARSIP · JALAN LEGIAN, KUTA",
    note: "Lokasi Sari Club & Paddy's Pub — titik nol ledakan pertama.",
    ready: true,
  },
  "groundZeroMemorialKuta": {
    photo: { src: assetUrl(photo2), credit: "Jonathan Liem", license: "Public domain", position: "center 50%" },
    label: "ARSIP · GROUND ZERO MEMORIAL KUTA",
    note: "Ditulis nama 202 korban; dikunjungi keluarga dari seluruh dunia.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "jalanLegianKuta",
  "bab-1": "groundZeroMemorialKuta",
  "bab-2": "jalanLegianKuta",
  "bab-3": "groundZeroMemorialKuta",
  "bab-4": "jalanLegianKuta",
  "bab-5": "groundZeroMemorialKuta",
  "bab-6": "jalanLegianKuta",
  "vonis": "groundZeroMemorialKuta",
  "sesudahnya": "jalanLegianKuta"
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
