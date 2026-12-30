import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/jemaah-al-noor-linwood.jpg";
import photo2 from "../assets/photos/christchurch-selandia-baru.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "jemaahAlNoorLinwood": {
    photo: { src: assetUrl(photo1), credit: "Paul Cull - www.paulcull.org", license: "CC BY-SA 4.0", position: "center 18%" },
    label: "TOKOH · JEMAAH AL NOOR LINWOOD",
    note: "Lima puluh satu jemaah masjid Christchurch Jumat korban penembakan Tarrant pada 15 Maret 2019 di Selandia Baru.",
    ready: true,
  },
  "christchurchSelandiaBaru": {
    photo: { src: assetUrl(photo2), credit: "Bernard Spragg. NZ from Christchurch, New Zealand", license: "CC0", position: "center 50%" },
    label: "ARSIP · CHRISTCHURCH, SELANDIA BARU",
    note: "Kota tempat dua masjid Al Noor dan Linwood diserang Tarrant saat salat Jumat pada Maret 2019.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "jemaahAlNoorLinwood",
  "bab-1": "christchurchSelandiaBaru",
  "bab-2": "jemaahAlNoorLinwood",
  "bab-3": "jemaahAlNoorLinwood",
  "bab-4": "christchurchSelandiaBaru",
  "vonis": "christchurchSelandiaBaru",
  "sesudahnya": "jemaahAlNoorLinwood"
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
