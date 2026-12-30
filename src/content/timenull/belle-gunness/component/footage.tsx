import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/belle-gunness.png";
import photo2 from "../assets/photos/la-porte-indiana.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "belleGunness": {
    photo: { src: assetUrl(photo1), credit: "Unknown author Unknown author", license: "Public domain", position: "center 18%" },
    label: "TOKOH · BELLE GUNNESS",
    note: "Janda peternak Indiana yang menghilang setelah kebakaran 1908; nasibnya diperdebatkan.",
    ready: true,
  },
  "laPorteIndiana": {
    photo: { src: assetUrl(photo2), credit: "MrHarman", license: "CC BY 3.0", position: "center 50%" },
    label: "ARSIP · LA PORTE, INDIANA",
    note: "Peternakan Gunness tempat delapan korban ditemukan terkubur pada 1908.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "belleGunness",
  "bab-1": "laPorteIndiana",
  "bab-2": "belleGunness",
  "bab-3": "laPorteIndiana",
  "bab-4": "belleGunness",
  "vonis": "laPorteIndiana",
  "sesudahnya": "laPorteIndiana"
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
