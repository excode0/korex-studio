import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/platipus.jpg";
import photo2 from "../assets/photos/sungai-australia-timur.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "platipus": {
    photo: { src: assetUrl(photo1), credit: "PanBK at English Wikipedia", license: "CC BY-SA 3.0", position: "center 18%" },
    label: "TOKOH · PLATIPUS",
    note: "Mamalia bertelur Australia yang berburu buta dengan sensor listrik di paruhnya.",
    ready: true,
  },
  "sungaiAustraliaTimur": {
    photo: { src: assetUrl(photo2), credit: "Calistemon", license: "CC BY-SA 4.0", position: "center 50%" },
    label: "ARSIP · SUNGAI AUSTRALIA TIMUR",
    note: "Habitat air tawar tempat platipus berburu udang dengan paruhnya yang sensitif listrik.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "platipus",
  "bab-1": "sungaiAustraliaTimur",
  "bab-2": "sungaiAustraliaTimur",
  "bab-3": "platipus",
  "bab-4": "platipus",
  "vonis": "platipus",
  "sesudahnya": "sungaiAustraliaTimur"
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
