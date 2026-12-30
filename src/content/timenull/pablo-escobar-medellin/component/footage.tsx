import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/pablo-escobar.jpg";
import photo3 from "../assets/photos/medell-n-kolombia.jpg";
import photo4 from "../assets/photos/la-catedral-envigado.jpg";
import photo5 from "../assets/photos/ledakan-avianca-203-1989.jpg";
import photo6 from "../assets/photos/la-catedral-penjara-escobar.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "pabloEscobar": {
    photo: { src: assetUrl(photo1), credit: "Colombian National Police", license: "Public domain", position: "center 18%" },
    label: "TOKOH · PABLO ESCOBAR",
    note: "Pemimpin Kartel Medellín; tewas tertembak polisi 2 Des 1993.",
    ready: true,
  },
  "medellNKolombia": {
    photo: { src: assetUrl(photo3), credit: "Juan Gómez", license: "CC BY 2.0", position: "center 50%" },
    label: "ARSIP · MEDELLÍN, KOLOMBIA",
    note: "Basis Kartel Medellín & lokasi kematian Escobar 1993.",
    ready: true,
  },
  "laCatedralEnvigado": {
    photo: { src: assetUrl(photo4), credit: "Roma Diachkin", license: "CC0", position: "center 50%" },
    label: "ARSIP · LA CATEDRAL, ENVIGADO",
    note: "Penjara mewah buatan Escobar tempat ia menyerahkan diri 1991.",
    ready: true,
  },
  "ledakanAvianca2031989": {
    photo: { src: assetUrl(photo5), credit: "Richard Vandervord", license: "CC BY-SA 4.0", position: "center 50%" },
    label: "ARSIP · LEDAKAN AVIANCA 203 (1989)",
    note: "Bom pesawat 110 tewas — dakwaan teror kartel menurut penyidik.",
    ready: true,
  },
  "laCatedralPenjaraEscobar": {
    photo: { src: assetUrl(photo6), credit: "Roma Diachkin", license: "CC0", position: "center 50%" },
    label: "ARSIP · LA CATEDRAL (PENJARA ESCOBAR)",
    note: "Penjara pribadi tempat Escobar ditahan 1991 sebelum kabur.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "pabloEscobar",
  "bab-1": "pabloEscobar",
  "bab-2": "medellNKolombia",
  "bab-3": "laCatedralEnvigado",
  "bab-4": "ledakanAvianca2031989",
  "bab-5": "laCatedralPenjaraEscobar",
  "vonis": "pabloEscobar",
  "sesudahnya": "pabloEscobar"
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
