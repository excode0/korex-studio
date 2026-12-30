import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/irving-picard.jpg";
import photo2 from "../assets/photos/harry-markopolos.jpg";
import photo3 from "../assets/photos/lipstick-building-manhattan.jpg";
import photo4 from "../assets/photos/laporan-markopolos-ke-sec.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "irvingPicard": {
    photo: { src: assetUrl(photo1), credit: "B.M.C. Durfee High School", license: "Public domain", position: "center 18%" },
    label: "TOKOH · IRVING PICARD",
    note: "Kurator hukum yang memulihkan aset untuk korban Madoff.",
    ready: true,
  },
  "harryMarkopolos": {
    photo: { src: assetUrl(photo2), credit: "Loyola College in Maryland", license: "Public domain", position: "center 18%" },
    label: "TOKOH · HARRY MARKOPOLOS",
    note: "Analis yang melaporkan skema Madoff ke SEC bertahun-tahun sebelum runtuh.",
    ready: true,
  },
  "lipstickBuildingManhattan": {
    photo: { src: assetUrl(photo3), credit: "Kenneth C. Zirkel", license: "CC BY 4.0", position: "center 50%" },
    label: "ARSIP · LIPSTICK BUILDING, MANHATTAN",
    note: "Kantor Madoff di lantai 17 tempat skema dijalankan.",
    ready: true,
  },
  "laporanMarkopolosKeSec": {
    photo: { src: assetUrl(photo4), credit: "Loyola College in Maryland", license: "Public domain", position: "center 50%" },
    label: "ARSIP · LAPORAN MARKOPOLOS KE SEC",
    note: "Peringatan 2000–2008 yang tidak ditindaklanjuti SEC secara memadai menurut IG SEC.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "irvingPicard",
  "bab-1": "harryMarkopolos",
  "bab-2": "lipstickBuildingManhattan",
  "bab-3": "laporanMarkopolosKeSec",
  "bab-4": "irvingPicard",
  "vonis": "harryMarkopolos",
  "sesudahnya": "lipstickBuildingManhattan"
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
