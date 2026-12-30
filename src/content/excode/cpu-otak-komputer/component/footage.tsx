import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/intel-4004.jpg";
import photo2 from "../assets/photos/socket-motherboard.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "intel4004": {
    photo: { src: assetUrl(photo1), credit: "Thomas Nguyen", license: "CC BY-SA 4.0", position: "center 18%" },
    label: "TOKOH · INTEL 4004",
    note: "Prosesor komersial pertama yang dipasarkan pada 1971.",
    ready: true,
  },
  "socketMotherboard": {
    photo: { src: assetUrl(photo2), credit: "Pstrahl", license: "CC BY-SA 4.0", position: "center 50%" },
    label: "ARSIP · SOCKET MOTHERBOARD",
    note: "Tempat prosesor terpasang dan terhubung ke RAM serta chipset.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "intel4004",
  "bab-1": "socketMotherboard",
  "bab-2": "intel4004",
  "bab-3": "socketMotherboard",
  "bab-4": "intel4004",
  "vonis": "intel4004",
  "sesudahnya": "intel4004"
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
