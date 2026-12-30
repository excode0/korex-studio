import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/snowtown-australia-selatan.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "snowtownAustraliaSelatan": {
    photo: { src: assetUrl(photo1), credit: "Wikimedia Commons", license: "CC BY-SA 3.0", position: "center 50%" },
    label: "ARSIP · SNOWTOWN, AUSTRALIA SELATAN",
    note: "Kota kecil tempat delapan tong berisi jasad korban ditemukan polisi di bank tua pada 1999.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "snowtownAustraliaSelatan",
  "bab-1": "snowtownAustraliaSelatan",
  "bab-2": "snowtownAustraliaSelatan",
  "bab-3": "snowtownAustraliaSelatan",
  "bab-4": "snowtownAustraliaSelatan",
  "vonis": "snowtownAustraliaSelatan",
  "sesudahnya": "snowtownAustraliaSelatan"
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
