import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/rantai-gergaji-chainsaw.jpg";
import photo2 from "../assets/photos/sproket-penggerak-chainsaw.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "rantaiGergajiChainsaw": {
    photo: { src: assetUrl(photo1), credit: "J.smith", license: "CC BY-SA 3.0", position: "center 18%" },
    label: "TOKOH · RANTAI GERGAJI CHAINSAW",
    note: "Rantai baja tanpa putus bergigi miring yang berputar mengelilingi palang pemandu memotong kayu log penggunanya.",
    ready: true,
  },
  "sproketPenggerakChainsaw": {
    photo: { src: assetUrl(photo2), credit: "Hiro36 at Japanese Wikipedia", license: "CC BY-SA 3.0", position: "center 50%" },
    label: "ARSIP · SPROKET PENGGERAK CHAINSAW",
    note: "Roda gigi kecil penggerak yang memutar rantai baja itu mengelilingi palang pemandu gergaji mesin rantai penggunanya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "rantaiGergajiChainsaw",
  "bab-1": "sproketPenggerakChainsaw",
  "bab-2": "sproketPenggerakChainsaw",
  "bab-3": "rantaiGergajiChainsaw",
  "bab-4": "rantaiGergajiChainsaw",
  "vonis": "sproketPenggerakChainsaw",
  "sesudahnya": "rantaiGergajiChainsaw"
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
