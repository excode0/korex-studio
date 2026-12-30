import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo2 from "../assets/photos/muchdi-pr.jpg";
import photo3 from "../assets/photos/cangkir-kopi-di-kabin.jpg";
import photo4 from "../assets/photos/laporan-tim-pencari-fakta.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "muchdiPr": {
    photo: { src: assetUrl(photo2), credit: "Tiur Humala, grandfather of Jeromi Mikhael", license: "Public domain", position: "center 18%" },
    label: "TOKOH · MUCHDI PR.",
    note: "Mantan deputi BIN; dibebaskan pengadilan 2008.",
    ready: true,
  },
  "cangkirKopiDiKabin": {
    photo: { src: assetUrl(photo3), credit: "Voice of America", license: "Public domain", position: "center 50%" },
    label: "ARSIP · CANGKIR KOPI DI KABIN",
    note: "Sarana arsenik ditemukan pada tubuh korban setelah autopsi Belanda.",
    ready: true,
  },
  "laporanTimPencariFakta": {
    photo: { src: assetUrl(photo4), credit: "Voice of America", license: "Public domain", position: "center 50%" },
    label: "ARSIP · LAPORAN TIM PENCARI FAKTA",
    note: "TPFG menelusuri jejak pejabat di balik pembunuhan (2005).",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "muchdiPr",
  "bab-1": "muchdiPr",
  "bab-2": "cangkirKopiDiKabin",
  "bab-3": "laporanTimPencariFakta",
  "bab-4": "muchdiPr",
  "bab-5": "muchdiPr",
  "bab-6": "cangkirKopiDiKabin",
  "vonis": "laporanTimPencariFakta",
  "sesudahnya": "muchdiPr"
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
