import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/green-river-king-county.jpg";
import photo2 from "../assets/photos/king-county-jail-seattle.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "greenRiverKingCounty": {
    photo: { src: assetUrl(photo1), credit: "Roc0ast3r", license: "CC0", position: "center 50%" },
    label: "ARSIP · GREEN RIVER, KING COUNTY",
    note: "Sungai tempat banyak jasad korban ditemukan sejak 1982.",
    ready: true,
  },
  "kingCountyJailSeattle": {
    photo: { src: assetUrl(photo2), credit: "Joe Mabel", license: "CC BY-SA 4.0", position: "center 50%" },
    label: "ARSIP · KING COUNTY JAIL, SEATTLE",
    note: "Tempat Ridgway ditahan pasca-penangkapan 2001.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "greenRiverKingCounty",
  "bab-1": "kingCountyJailSeattle",
  "bab-2": "greenRiverKingCounty",
  "bab-3": "kingCountyJailSeattle",
  "bab-4": "greenRiverKingCounty",
  "bab-5": "kingCountyJailSeattle",
  "vonis": "greenRiverKingCounty",
  "sesudahnya": "kingCountyJailSeattle"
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
