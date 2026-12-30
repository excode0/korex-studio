import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/eksekusi-federal-2001.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "eksekusiFederal2001": {
    photo: { src: assetUrl(photo1), credit: "Federal Bureau of Investigation", license: "Public domain", position: "center 50%" },
    label: "ARSIP · EKSEKUSI FEDERAL 2001",
    note: "Pelaksanaan hukuman mati federal suntik mati McVeigh di Terre Haute Indiana pada Juni 2001.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "eksekusiFederal2001",
  "bab-1": "eksekusiFederal2001",
  "bab-2": "eksekusiFederal2001",
  "bab-3": "eksekusiFederal2001",
  "bab-4": "eksekusiFederal2001",
  "vonis": "eksekusiFederal2001",
  "sesudahnya": "eksekusiFederal2001"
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
