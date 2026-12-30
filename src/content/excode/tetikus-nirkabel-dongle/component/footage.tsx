import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/meja-kerja-komputer.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "mejaKerjaKomputer": {
    photo: { src: assetUrl(photo1), credit: "MatthewHoobin", license: "CC0", position: "center 50%" },
    label: "ARSIP · MEJA KERJA KOMPUTER",
    note: "Tempat dongle mungil tercolok permanen menerima tetikus nirkabel menggerakkan kursor sepanjang hari kerjanya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "mejaKerjaKomputer",
  "bab-1": "mejaKerjaKomputer",
  "bab-2": "mejaKerjaKomputer",
  "bab-3": "mejaKerjaKomputer",
  "bab-4": "mejaKerjaKomputer",
  "vonis": "mejaKerjaKomputer",
  "sesudahnya": "mejaKerjaKomputer"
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
  return <EXFootagePlate {...rest} slug={c.slug} chapterId={chapterId ?? chapter.id} photo={pick.photo} label={pick.label} note={pick.note}
      placeholder={pick.ready === false}
      filename={`src/content/excode/${c.slug}/assets/${chapterId ?? chapter.id}.mp4`} />;
}
