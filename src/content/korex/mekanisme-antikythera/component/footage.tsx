import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/mekanisme-antikythera.jpg";
import photo2 from "../assets/photos/lepas-pulau-antikythera.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "mekanismeAntikythera": {
    photo: { src: assetUrl(photo1), credit: "Logg Tandy", license: "CC BY 4.0", position: "center 18%" },
    label: "TOKOH · MEKANISME ANTIKYTHERA",
    note: "Komputer analog perunggu Yunani kuno untuk astronomi dan kalender.",
    ready: true,
  },
  "lepasPulauAntikythera": {
    photo: { src: assetUrl(photo2), credit: "Jimmyoneill at English Wikipedia", license: "CC BY 2.5", position: "center 50%" },
    label: "ARSIP · LEPAS PULAU ANTIKYTHERA",
    note: "Lokasi bangkai kapal tempat mekanisme itu ditemukan pada 1901.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "mekanismeAntikythera",
  "bab-1": "lepasPulauAntikythera",
  "bab-2": "mekanismeAntikythera",
  "bab-3": "mekanismeAntikythera",
  "bab-4": "mekanismeAntikythera",
  "vonis": "mekanismeAntikythera",
  "sesudahnya": "lepasPulauAntikythera"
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
