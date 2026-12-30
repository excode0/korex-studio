import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/baikal-winter.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  /** false = footage asli belum diunduh; tampil placeholder berukuran slot aslinya. */
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "iceWide": {
    "photo": {
      "src": assetUrl(photo1),
      "credit": "Sergey Pesterev (Wikimedia Commons)",
      "license": "CC BY-SA 4.0",
      "position": "center 50%"
    },
    "label": "KONTEKS · DANAU BAIKAL DI MUSIM DINGIN",
    "note": "Permukaan Baikal yang membeku — dokumentasi umum danau.",
    "ready": true
  },
  "iceTight": {
    "photo": {
      "src": assetUrl(photo1),
      "credit": "Sergey Pesterev (Wikimedia Commons)",
      "license": "CC BY-SA 4.0",
      "position": "center 35%"
    },
    "label": "KONTEKS · ES BAIKAL",
    "note": "Detail permukaan es Baikal di musim dingin.",
    "ready": true
  }
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "iceWide",
  "bab-1": "iceWide",
  "bab-2": "iceTight",
  "bab-3": "iceWide",
  "bab-4": "iceTight",
  "vonis": "iceWide",
  "sesudahnya": "iceTight"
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
