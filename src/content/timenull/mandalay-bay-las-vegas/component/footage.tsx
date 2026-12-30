import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo2 from "../assets/photos/mandalay-bay-las-vegas-strip.jpg";
import photo3 from "../assets/photos/las-vegas-village-route-91.jpg";
import photo4 from "../assets/photos/laporan-lvmpd-2018.jpg";
import photo5 from "../assets/photos/kamera-koridor-hotel.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "mandalayBayLasVegasStrip": {
    photo: { src: assetUrl(photo2), credit: "Loganfrick", license: "CC BY-SA 4.0", position: "center 50%" },
    label: "ARSIP · MANDALAY BAY, LAS VEGAS STRIP",
    note: "Hotel tempat tembakan berasal dari jendela lantai 32 suite 32-135.",
    ready: true,
  },
  "lasVegasVillageRoute91": {
    photo: { src: assetUrl(photo3), credit: "Mariordo (Mario Roberto Durán Ortiz)", license: "CC BY-SA 4.0", position: "center 50%" },
    label: "ARSIP · LAS VEGAS VILLAGE (ROUTE 91)",
    note: "Lokasi festival country tempat kerumunan ditembaki.",
    ready: true,
  },
  "laporanLvmpd2018": {
    photo: { src: assetUrl(photo4), credit: "cdschock", license: "CC BY 2.0", position: "center 50%" },
    label: "ARSIP · LAPORAN LVMPD 2018",
    note: "Rekonstruksi resmi 91 detik gelombang utama & linimasa serangan.",
    ready: true,
  },
  "kameraKoridorHotel": {
    photo: { src: assetUrl(photo5), credit: "cdschock", license: "CC BY 2.0", position: "center 50%" },
    label: "ARSIP · KAMERA KORIDOR HOTEL",
    note: "Bukti pergerakan Paddock membawa koper berisi senjata ke suite.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "mandalayBayLasVegasStrip",
  "bab-1": "mandalayBayLasVegasStrip",
  "bab-2": "lasVegasVillageRoute91",
  "bab-3": "laporanLvmpd2018",
  "bab-4": "kameraKoridorHotel",
  "bab-5": "mandalayBayLasVegasStrip",
  "vonis": "mandalayBayLasVegasStrip",
  "sesudahnya": "lasVegasVillageRoute91"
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
