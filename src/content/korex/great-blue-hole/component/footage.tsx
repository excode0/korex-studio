import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/great-blue-hole.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  /** false = footage asli belum diunduh; tampil placeholder berukuran slot aslinya. */
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "aerialWide": {
    "photo": {
      "src": assetUrl(photo1),
      "credit": "European Union, Copernicus Sentinel-2 imagery",
      "license": "Attribution",
      "position": "center 50%"
    },
    "label": "ARSIP · GREAT BLUE HOLE DARI UDARA",
    "note": "Citra satelit Copernicus (2024) — Great Blue Hole, Lighthouse Reef, Belize.",
    "ready": true
  },
  "aerialTight": {
    "photo": {
      "src": assetUrl(photo1),
      "credit": "European Union, Copernicus Sentinel-2 imagery",
      "license": "Attribution",
      "position": "center 35%"
    },
    "label": "KONTEKS · LUBANG BIRU BELIZE",
    "note": "Citra satelit Copernicus (2024) — crop lebih dekat pada mulut lubang.",
    "ready": true
  }
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "aerialWide",
  "bab-1": "aerialWide",
  "bab-2": "aerialTight",
  "bab-3": "aerialTight",
  "bab-4": "aerialWide",
  "vonis": "aerialWide",
  "sesudahnya": "aerialTight"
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
  return (
    <KOFootagePlate
      {...rest}
      slug={c.slug}
      chapterId={chapterId ?? chapter.id}
      photo={pick.photo}
      label={pick.label}
      note={pick.note}
      placeholder={pick.ready === false}
      filename={pick.filename ?? `src/content/korex/${c.slug}/assets/${chapterId ?? chapter.id}.mp4`}
    />
  );
}
