import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/albert-desalvo.jpg";
import photo2 from "../assets/photos/mary-sullivan.jpg";
import photo3 from "../assets/photos/boston-massachusetts.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "albertDesalvo": {
    photo: { src: assetUrl(photo1), credit: "Federal Bureau of Investigation (FBI) -Strangler Bureau", license: "Public domain", position: "center 18%" },
    label: "TOKOH · ALBERT DESALVO",
    note: "Pria yang mengaku sebagai Boston Strangler, wafat dibunuh di penjara pada 1973.",
    ready: true,
  },
  "marySullivan": {
    photo: { src: assetUrl(photo2), credit: "Unknown photographer, certainly deceased.", license: "Public domain", position: "center 18%" },
    label: "TOKOH · MARY SULLIVAN",
    note: "Korban terakhir 1964 yang DNA-nya pada 2013 dikaitkan dengan DeSalvo.",
    ready: true,
  },
  "bostonMassachusetts": {
    photo: { src: assetUrl(photo3), credit: "Ajay Suresh from New York, NY, USA", license: "CC BY 2.0", position: "center 50%" },
    label: "ARSIP · BOSTON, MASSACHUSETTS",
    note: "Kota tempat 13 serangan 1962–1964 tercatat dalam rangkaian Boston Strangler.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "albertDesalvo",
  "bab-1": "bostonMassachusetts",
  "bab-2": "albertDesalvo",
  "bab-3": "albertDesalvo",
  "bab-4": "marySullivan",
  "vonis": "marySullivan",
  "sesudahnya": "bostonMassachusetts"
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
