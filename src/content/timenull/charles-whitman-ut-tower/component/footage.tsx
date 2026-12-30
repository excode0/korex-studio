import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/universitas-texas-di-austin.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "universitasTexasDiAustin": {
    photo: { src: assetUrl(photo1), credit: "John Cummings", license: "CC BY-SA 3.0", position: "center 50%" },
    label: "ARSIP · UNIVERSITAS TEXAS DI AUSTIN",
    note: "Kampus tempat Whitman menembaki dari menara utama pada 1966.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "universitasTexasDiAustin",
  "bab-1": "universitasTexasDiAustin",
  "bab-2": "universitasTexasDiAustin",
  "bab-3": "universitasTexasDiAustin",
  "bab-4": "universitasTexasDiAustin",
  "vonis": "universitasTexasDiAustin",
  "sesudahnya": "universitasTexasDiAustin"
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
