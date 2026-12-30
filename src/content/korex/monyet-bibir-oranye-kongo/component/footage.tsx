import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/monyet-likweli.jpg";
import photo2 from "../assets/photos/hutan-kongo.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "monyetLikweli": {
    photo: { src: assetUrl(photo1), credit: "Daniel Rosengren", license: "CC BY 4.0", position: "center 18%" },
    label: "TOKOH · MONYET LIKWELI",
    note: "Monyet Kongo berbibir oranye yang dikonfirmasi spesies baru pada 2026.",
    ready: true,
  },
  "hutanKongo": {
    photo: { src: assetUrl(photo2), credit: "Kmusser", license: "CC BY-SA 4.0", position: "center 50%" },
    label: "ARSIP · HUTAN KONGO",
    note: "Ekosistem hutan tempat monyet berbibir oranye hidup tersembunyi.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "monyetLikweli",
  "bab-1": "monyetLikweli",
  "bab-2": "monyetLikweli",
  "bab-3": "monyetLikweli",
  "bab-4": "hutanKongo",
  "vonis": "monyetLikweli",
  "sesudahnya": "hutanKongo"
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
