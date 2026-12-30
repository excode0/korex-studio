import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/harold-shipman.jpg";
import photo2 from "../assets/photos/hyde-manchester.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "haroldShipman": {
    photo: { src: assetUrl(photo1), credit: "Unknown author Unknown author", license: "CC0", position: "center 18%" },
    label: "TOKOH · HAROLD SHIPMAN",
    note: "Dokter terpidana 15 hukuman seumur hidup, wafat 2004 di penjara.",
    ready: true,
  },
  "hydeManchester": {
    photo: { src: assetUrl(photo2), credit: "G-13114", license: "CC BY-SA 4.0", position: "center 50%" },
    label: "ARSIP · HYDE, MANCHESTER",
    note: "Klinik dokter Shipman tempat pasien-pasiennya meninggal selama puluhan tahun.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "haroldShipman",
  "bab-1": "hydeManchester",
  "bab-2": "hydeManchester",
  "bab-3": "haroldShipman",
  "bab-4": "haroldShipman",
  "vonis": "haroldShipman",
  "sesudahnya": "hydeManchester"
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
