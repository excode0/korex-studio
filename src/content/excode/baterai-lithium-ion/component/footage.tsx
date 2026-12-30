import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/sel-komersial-1991.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "selKomersial1991": {
    photo: { src: assetUrl(photo1), credit: "Kristoferb", license: "CC BY-SA 3.0", position: "center 18%" },
    label: "TOKOH · SEL KOMERSIAL 1991",
    note: "Baterai lithium-ion pertama yang dipasarkan Sony pada 1991.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "selKomersial1991",
  "bab-1": "selKomersial1991",
  "bab-2": "selKomersial1991",
  "bab-3": "selKomersial1991",
  "bab-4": "selKomersial1991",
  "vonis": "selKomersial1991",
  "sesudahnya": "selKomersial1991"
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
