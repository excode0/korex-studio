import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/rostov-on-don-rusia.jpg";
import photo2 from "../assets/photos/grup-darah-langka.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "rostovOnDonRusia": {
    photo: { src: assetUrl(photo1), credit: "Smarchenk and Andrew Krizhanovsky (compilation)", license: "CC BY-SA 3.0", position: "center 50%" },
    label: "ARSIP · ROSTOV-ON-DON, RUSIA",
    note: "Wilayah perburuan Chikatilo selama 1978–1990 di era Soviet hingga Rusia.",
    ready: true,
  },
  "grupDarahLangka": {
    photo: { src: assetUrl(photo2), credit: "Unknown Unknown", license: "Public domain", position: "center 50%" },
    label: "ARSIP · GRUP DARAH LANGKA",
    note: "Kecocokan golongan darah langka dengan air mani di TKP yang membantu penyidikan.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "rostovOnDonRusia",
  "bab-1": "rostovOnDonRusia",
  "bab-2": "grupDarahLangka",
  "bab-3": "rostovOnDonRusia",
  "bab-4": "rostovOnDonRusia",
  "vonis": "rostovOnDonRusia",
  "sesudahnya": "rostovOnDonRusia"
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
