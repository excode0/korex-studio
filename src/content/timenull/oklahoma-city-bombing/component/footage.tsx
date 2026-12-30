import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo3 from "../assets/photos/oklahoma-city-national-memorial.jpg";
import photo4 from "../assets/photos/truk-ryder-dengan-bom-anfo.jpg";
import photo5 from "../assets/photos/plat-tanpa-registrasi.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "oklahomaCityNationalMemorial": {
    photo: { src: assetUrl(photo3), credit: "Michael Barera", license: "CC BY-SA 4.0", position: "center 50%" },
    label: "ARSIP · OKLAHOMA CITY NATIONAL MEMORIAL",
    note: "Monumen 168 kursi kosong untuk setiap korban.",
    ready: true,
  },
  "trukRyderDenganBomAnfo": {
    photo: { src: assetUrl(photo4), credit: "Staff Sergeant Preston Chasteen", license: "Public domain", position: "center 50%" },
    label: "ARSIP · TRUK RYDER DENGAN BOM ANFO",
    note: "Kendaraan sewaan yang membawa ±2 ton bahan peledak.",
    ready: true,
  },
  "platTanpaRegistrasi": {
    photo: { src: assetUrl(photo5), credit: "Federal Bureau of Investigation", license: "Public domain", position: "center 50%" },
    label: "ARSIP · PLAT TANPA REGISTRASI",
    note: "Alasan McVeigh langsung ditahan sesudah ledakan.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "oklahomaCityNationalMemorial",
  "bab-1": "oklahomaCityNationalMemorial",
  "bab-2": "oklahomaCityNationalMemorial",
  "bab-3": "trukRyderDenganBomAnfo",
  "bab-4": "platTanpaRegistrasi",
  "bab-5": "oklahomaCityNationalMemorial",
  "vonis": "oklahomaCityNationalMemorial",
  "sesudahnya": "oklahomaCityNationalMemorial"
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
