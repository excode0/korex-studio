import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/batalyon-834-wakanga-mere-nagekeo.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "batalyon834WakangaMereNagekeo": {
    photo: { src: assetUrl(photo1), credit: "Novia Aziza", license: "CC BY-SA 4.0", position: "center 50%" },
    label: "ARSIP · BATALYON 834/WAKANGA MERE, NAGEKEO",
    note: "Satuan tempat penganiayaan terjadi hingga korban meninggal 6 Agustus 2025.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "batalyon834WakangaMereNagekeo",
  "bab-1": "batalyon834WakangaMereNagekeo",
  "bab-2": "batalyon834WakangaMereNagekeo",
  "bab-3": "batalyon834WakangaMereNagekeo",
  "bab-4": "batalyon834WakangaMereNagekeo",
  "vonis": "batalyon834WakangaMereNagekeo",
  "sesudahnya": "batalyon834WakangaMereNagekeo"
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
