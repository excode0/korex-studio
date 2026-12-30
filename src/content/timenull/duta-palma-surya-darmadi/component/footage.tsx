import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/surya-darmadi.jpg";
import photo2 from "../assets/photos/kawasan-hutan-indragiri-hulu-riau.jpg";
import photo3 from "../assets/photos/gedung-kejaksaan-agung-ri.jpg";
import photo4 from "../assets/photos/izin-lahan-37-095-hektare.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "suryaDarmadi": {
    photo: { src: assetUrl(photo1), credit: "AntaraTV (Wikimedia Commons)", license: "CC BY 3.0", position: "center 18%" },
    label: "TOKOH · SURYA DARMADI",
    note: "Foto sidang Surya Darmadi (arsip AntaraTV). Menyerahkan diri 15 Agustus 2022 dan menjalani hukuman 16 tahun sesuai kasasi MA.",
    ready: true,
  },
  "kawasanHutanIndragiriHuluRiau": {
    photo: { src: assetUrl(photo2), credit: "Aidenvironment (Wikimedia Commons)", license: "CC BY-SA 2.0", position: "center 50%" },
    label: "ARSIP · KAWASAN HUTAN INDRAGIRI HULU, RIAU",
    note: "Foto arsip konteks deforestasi kawasan hutan di Riau (2006) — bukan dokumentasi bidang lahan spesifik Duta Palma.",
    ready: true,
  },
  "gedungKejaksaanAgungRi": {
    photo: { src: assetUrl(photo3), credit: "Medelam (Wikimedia Commons)", license: "CC BY-SA 4.0", position: "center 50%" },
    label: "ARSIP · GEDUNG KEJAKSAAN AGUNG RI",
    note: "Gedung Kejaksaan Agung RI (arsip 2025), tempat Surya Darmadi menyerahkan diri pada 15 Agustus 2022.",
    ready: true,
  },
  "izinLahan37095Hektare": {
    photo: { src: assetUrl(photo4), credit: "Hayden (Wikimedia Commons)", license: "CC BY 2.0", position: "center 50%" },
    label: "ARSIP · IZIN LAHAN 37.095 HEKTARE",
    note: "Foto arsip konteks pembukaan lahan sawit di Riau (2007) — bukan bukti bidang resmi Duta Palma.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "suryaDarmadi",
  "bab-1": "kawasanHutanIndragiriHuluRiau",
  "bab-2": "gedungKejaksaanAgungRi",
  "bab-3": "suryaDarmadi",
  "bab-4": "suryaDarmadi",
  "bab-5": "suryaDarmadi",
  "vonis": "suryaDarmadi",
  "sesudahnya": "izinLahan37095Hektare"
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
