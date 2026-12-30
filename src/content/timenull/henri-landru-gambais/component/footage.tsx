import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/henri-d-sir-landru.jpg";
import photo2 from "../assets/photos/gambais-prancis.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "henriDSirLandru": {
    photo: { src: assetUrl(photo1), credit: "Anonymous Unknown author", license: "Public domain", position: "center 18%" },
    label: "TOKOH · HENRI DÉSIRÉ LANDRU",
    note: "Bluebeard Gambais terpidana sebelas pembunuhan perempuan masa perang yang dipenggal pada 1922.",
    ready: true,
  },
  "gambaisPrancis": {
    photo: { src: assetUrl(photo2), credit: "ℍenry Salomé", license: "CC BY-SA 3.0", position: "center 50%" },
    label: "ARSIP · GAMBAIS, PRANCIS",
    note: "Desa tempat villa Landru menjadi lokasi pembunuhan sebelas perempuan korbannya masa perang.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "henriDSirLandru",
  "bab-1": "gambaisPrancis",
  "bab-2": "gambaisPrancis",
  "bab-3": "gambaisPrancis",
  "bab-4": "henriDSirLandru",
  "vonis": "henriDSirLandru",
  "sesudahnya": "gambaisPrancis"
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
