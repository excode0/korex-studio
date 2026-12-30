import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/angel-falls.jpg";
import photo2 from "../assets/photos/tepui-auy-n.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "angelFalls": {
    photo: { src: assetUrl(photo1), credit: "Rich Childs", license: "CC BY 2.0", position: "center 18%" },
    label: "TOKOH · ANGEL FALLS",
    note: "Air terjun dengan jatuhan tak terputus tertinggi di dunia di Venezuela.",
    ready: true,
  },
  "tepuiAuyN": {
    photo: { src: assetUrl(photo2), credit: "Christoph Kühnhanss, CH-3011 BERN", license: "Public domain", position: "center 50%" },
    label: "ARSIP · TEPUI AUYÁN",
    note: "Gunung meja tempat Sungai Churún mengalir lalu jatuh menjadi Angel Falls.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "angelFalls",
  "bab-1": "angelFalls",
  "bab-2": "tepuiAuyN",
  "bab-3": "angelFalls",
  "bab-4": "tepuiAuyN",
  "vonis": "angelFalls",
  "sesudahnya": "tepuiAuyN"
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
