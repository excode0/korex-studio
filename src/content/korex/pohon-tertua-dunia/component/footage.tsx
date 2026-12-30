import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/bristlecone-forest.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  /** false = footage asli belum diunduh; tampil placeholder berukuran slot aslinya. */
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "forestWide": {
    "photo": {
      "src": assetUrl(photo1),
      "credit": "Janine Sprout (Wikimedia Commons)",
      "license": "CC BY-SA 4.0",
      "position": "center 50%"
    },
    "label": "KONTEKS · HUTAN BRISTLECONE",
    "note": "Hutan pinus bristlecone di habitat alaminya — bukan lokasi persis Methuselah.",
    "ready": true
  },
  "forestTight": {
    "photo": {
      "src": assetUrl(photo1),
      "credit": "Janine Sprout (Wikimedia Commons)",
      "license": "CC BY-SA 4.0",
      "position": "center 32%"
    },
    "label": "KONTEKS · PINUS BRISTLECONE",
    "note": "Detail habitat pinus bristlecone di White Mountains, California.",
    "ready": true
  }
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "forestWide",
  "bab-1": "forestWide",
  "bab-2": "forestTight",
  "bab-3": "forestWide",
  "bab-4": "forestTight",
  "vonis": "forestWide",
  "sesudahnya": "forestTight"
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
