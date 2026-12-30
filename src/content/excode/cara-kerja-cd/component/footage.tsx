import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/compact-discs.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  /** false = footage asli belum diunduh; tampil placeholder berukuran slot aslinya. */
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "discWide": {
    "photo": {
      "src": assetUrl(photo1),
      "credit": "Dietmar Rabich (Wikimedia Commons)",
      "license": "CC BY-SA 4.0",
      "position": "center 50%"
    },
    "label": "ARSIP · KEPINGAN COMPACT DISC",
    "note": "Foto kepingan Compact Disc (dokumentasi umum).",
    "ready": true
  },
  "discTight": {
    "photo": {
      "src": assetUrl(photo1),
      "credit": "Dietmar Rabich (Wikimedia Commons)",
      "license": "CC BY-SA 4.0",
      "position": "center 35%"
    },
    "label": "KONTEKS · PERMUKAAN CD",
    "note": "Detail kepingan CD sebagai konteks permukaan pembaca laser.",
    "ready": true
  }
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "discWide",
  "bab-1": "discWide",
  "bab-2": "discTight",
  "bab-3": "discWide",
  "bab-4": "discTight",
  "vonis": "discWide",
  "sesudahnya": "discTight"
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
    <EXFootagePlate
      {...rest}
      slug={c.slug}
      chapterId={chapterId ?? chapter.id}
      photo={pick.photo}
      label={pick.label}
      note={pick.note}
      placeholder={pick.ready === false}
      filename={pick.filename ?? `src/content/excode/${c.slug}/assets/${chapterId ?? chapter.id}.mp4`}
    />
  );
}
