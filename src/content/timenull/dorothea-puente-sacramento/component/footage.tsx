import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/dorothea-puente.jpg";
import photo2 from "../assets/photos/1426-f-street-sacramento.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "dorotheaPuente": {
    photo: { src: assetUrl(photo1), credit: "Sacramento Police Department", license: "Public domain", position: "center 18%" },
    label: "TOKOH · DOROTHEA PUENTE",
    note: "Terpidana seumur hidup atas pembunuhan penghuni kos Sacramento, wafat 2011.",
    ready: true,
  },
  "1426FStreetSacramento": {
    photo: { src: assetUrl(photo2), credit: "Quintin Soloviev", license: "CC BY 4.0", position: "center 50%" },
    label: "ARSIP · 1426 F STREET, SACRAMENTO",
    note: "Rumah kos Puente tempat sembilan kuburan ditemukan pada 1988.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "dorotheaPuente",
  "bab-1": "1426FStreetSacramento",
  "bab-2": "1426FStreetSacramento",
  "bab-3": "dorotheaPuente",
  "bab-4": "dorotheaPuente",
  "vonis": "1426FStreetSacramento",
  "sesudahnya": "1426FStreetSacramento"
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
