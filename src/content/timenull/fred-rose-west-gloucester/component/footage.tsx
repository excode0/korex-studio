import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/rose-west.jpg";
import photo2 from "../assets/photos/25-cromwell-street-gloucester.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "roseWest": {
    photo: { src: assetUrl(photo1), credit: "T.Kiya from Japan", license: "CC BY-SA 2.0", position: "center 18%" },
    label: "TOKOH · ROSE WEST",
    note: "Terpidana 10 hukuman seumur hidup atas pembunuhan Gloucester 1967–1987.",
    ready: true,
  },
  "25CromwellStreetGloucester": {
    photo: { src: assetUrl(photo2), credit: "Saffron Blaze", license: "CC BY-SA 3.0", position: "center 50%" },
    label: "ARSIP · 25 CROMWELL STREET, GLOUCESTER",
    note: "Rumah West tempat sembilan korban ditemukan terkubur pada 1994.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "roseWest",
  "bab-1": "25CromwellStreetGloucester",
  "bab-2": "25CromwellStreetGloucester",
  "bab-3": "25CromwellStreetGloucester",
  "bab-4": "roseWest",
  "vonis": "roseWest",
  "sesudahnya": "25CromwellStreetGloucester"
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
