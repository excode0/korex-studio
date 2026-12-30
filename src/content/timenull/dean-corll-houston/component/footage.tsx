import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/dean-arnold-corll.jpg";
import photo2 from "../assets/photos/houston-texas.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "deanArnoldCorll": {
    photo: { src: assetUrl(photo1), credit: "US Military", license: "Public domain", position: "center 18%" },
    label: "TOKOH · DEAN ARNOLD CORLL",
    note: "Pembunuh Houston 1970–73 yang tewas ditembak ajudannya sebelum diadili.",
    ready: true,
  },
  "houstonTexas": {
    photo: { src: assetUrl(photo2), credit: "Katie Haugland Brown", license: "CC BY 2.0", position: "center 50%" },
    label: "ARSIP · HOUSTON, TEXAS",
    note: "Kota tempat Corll dan ajudannya membunuh 28 korban antara 1970 dan 1973.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "deanArnoldCorll",
  "bab-1": "houstonTexas",
  "bab-2": "houstonTexas",
  "bab-3": "houstonTexas",
  "bab-4": "deanArnoldCorll",
  "vonis": "houstonTexas",
  "sesudahnya": "houstonTexas"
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
