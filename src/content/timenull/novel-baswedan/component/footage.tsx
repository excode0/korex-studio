import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/novel-baswedan.jpg";
import photo2 from "../assets/photos/kelapa-gading-jakarta-utara.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "novelBaswedan": {
    photo: { src: assetUrl(photo1), credit: "Sorge Magazine", license: "CC BY 3.0", position: "center 18%" },
    label: "TOKOH · NOVEL BASWEDAN",
    note: "Penyidik senior KPK yang diserang air keras 11 Apr 2017.",
    ready: true,
  },
  "kelapaGadingJakartaUtara": {
    photo: { src: assetUrl(photo2), credit: "Medelam", license: "CC BY-SA 4.0", position: "center 50%" },
    label: "ARSIP · KELAPA GADING, JAKARTA UTARA",
    note: "Lokasi penyiraman dekat Masjid Al-Ihsan, subuh 11 April 2017.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "novelBaswedan",
  "bab-1": "kelapaGadingJakartaUtara",
  "bab-2": "novelBaswedan",
  "bab-3": "kelapaGadingJakartaUtara",
  "bab-4": "novelBaswedan",
  "bab-5": "kelapaGadingJakartaUtara",
  "vonis": "novelBaswedan",
  "sesudahnya": "kelapaGadingJakartaUtara"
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
