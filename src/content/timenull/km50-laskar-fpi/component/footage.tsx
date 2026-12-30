import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/habib-rizieq-shihab.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "habibRizieqShihab": {
    photo: { src: assetUrl(photo1), credit: "Nabawi TV", license: "CC BY 3.0", position: "center 18%" },
    label: "TOKOH · HABIB RIZIEQ SHIHAB",
    note: "Dipenjara dalam perkara tes swab (2021) terpisah dari KM 50.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "habibRizieqShihab",
  "bab-1": "habibRizieqShihab",
  "bab-2": "habibRizieqShihab",
  "bab-3": "habibRizieqShihab",
  "bab-4": "habibRizieqShihab",
  "bab-5": "habibRizieqShihab",
  "vonis": "habibRizieqShihab",
  "sesudahnya": "habibRizieqShihab"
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
