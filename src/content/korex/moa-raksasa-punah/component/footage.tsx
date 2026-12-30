import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/moa-raksasa-dinornis.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "moaRaksasaDinornis": {
    photo: { src: assetUrl(photo1), credit: "Natural History Museum, London", license: "CC BY 4.0", position: "center 18%" },
    label: "TOKOH · MOA RAKSASA DINORNIS",
    note: "Burung terbesar pernah hidup dari Selandia Baru setinggi tiga koma enam meter yang punah total abad kelima belas oleh perburuan manusia awalnya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "moaRaksasaDinornis",
  "bab-1": "moaRaksasaDinornis",
  "bab-2": "moaRaksasaDinornis",
  "bab-3": "moaRaksasaDinornis",
  "bab-4": "moaRaksasaDinornis",
  "vonis": "moaRaksasaDinornis",
  "sesudahnya": "moaRaksasaDinornis"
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
