import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/taman-nasional-sequoia.jpg";
import photo2 from "../assets/photos/sierra-nevada-california.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "tamanNasionalSequoia": {
    photo: { src: assetUrl(photo1), credit: "Kimon Berlin", license: "CC BY-SA 2.0", position: "center 18%" },
    label: "TOKOH · TAMAN NASIONAL SEQUOIA",
    note: "Taman lindung California tempat General Sherman tumbuh berusia lebih dari dua ribu tahun.",
    ready: true,
  },
  "sierraNevadaCalifornia": {
    photo: { src: assetUrl(photo2), credit: "Jeffrey Pang from Pittsburgh, PA, USA", license: "CC BY 2.0", position: "center 50%" },
    label: "ARSIP · SIERRA NEVADA, CALIFORNIA",
    note: "Pegunungan tempat sequoia raksasa purba General Sherman selamat dari api dan penebangan historis.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "tamanNasionalSequoia",
  "bab-1": "tamanNasionalSequoia",
  "bab-2": "sierraNevadaCalifornia",
  "bab-3": "sierraNevadaCalifornia",
  "bab-4": "tamanNasionalSequoia",
  "vonis": "tamanNasionalSequoia",
  "sesudahnya": "tamanNasionalSequoia"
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
  return <KOFootagePlate {...rest} slug={c.slug} chapterId={chapterId ?? chapter.id} photo={pick.photo} label={pick.label} note={pick.note}
      placeholder={pick.ready === false}
      filename={`src/content/korex/${c.slug}/assets/${chapterId ?? chapter.id}.mp4`} />;
}
