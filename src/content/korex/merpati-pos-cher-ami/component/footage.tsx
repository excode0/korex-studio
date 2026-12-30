import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/cher-ami.jpg";
import photo2 from "../assets/photos/batalion-lost.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "cherAmi": {
    photo: { src: assetUrl(photo1), credit: "United States Signal Corps derivative work: Trizek here or on fr:wp", license: "Public domain", position: "center 18%" },
    label: "TOKOH · CHER AMI",
    note: "Merpati pos AS pembawa pesan penyelamatan Batalion Lost pada Oktober 1918.",
    ready: true,
  },
  "batalionLost": {
    photo: { src: assetUrl(photo2), credit: "Wilson44691", license: "Public domain", position: "center 18%" },
    label: "TOKOH · BATALION LOST",
    note: "Satuan Amerika terkepung di Argonne yang diselamatkan berkat pesan Cher Ami.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "cherAmi",
  "bab-1": "batalionLost",
  "bab-2": "cherAmi",
  "bab-3": "batalionLost",
  "bab-4": "cherAmi",
  "vonis": "cherAmi",
  "sesudahnya": "cherAmi"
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
