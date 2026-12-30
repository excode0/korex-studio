import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/d-b-cooper.jpg";
import photo2 from "../assets/photos/william-j-rataczak.jpg";
import photo3 from "../assets/photos/boeing-727-langit-washington.jpg";
import photo4 from "../assets/photos/hutan-clark-county-washington.jpg";
import photo5 from "../assets/photos/catatan-tebusan-di-seattle.jpg";
import photo6 from "../assets/photos/uang-di-tepi-columbia-1980.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "dBCooper": {
    photo: { src: assetUrl(photo1), credit: "Roy Rose", license: "Public domain", position: "center 18%" },
    label: "TOKOH · ‘D.B. COOPER’",
    note: "Nama keliru dari media; FBI tidak pernah mengidentifikasi siapa pun secara resmi.",
    ready: true,
  },
  "williamJRataczak": {
    photo: { src: assetUrl(photo2), credit: "Roy Rose", license: "Public domain", position: "center 18%" },
    label: "TOKOH · WILLIAM J. RATACZAK",
    note: "Kapten yang mendaratkan pesawat dengan patuh pada 1971.",
    ready: true,
  },
  "boeing727LangitWashington": {
    photo: { src: assetUrl(photo3), credit: "Iberia Airlines", license: "CC BY 2.0", position: "center 50%" },
    label: "ARSIP · BOEING 727, LANGIT WASHINGTON",
    note: "Penerbangan 305 Portland–Seattle tempat parasut diluncurkan.",
    ready: true,
  },
  "hutanClarkCountyWashington": {
    photo: { src: assetUrl(photo4), credit: "Visitor7", license: "CC BY-SA 3.0", position: "center 50%" },
    label: "ARSIP · HUTAN CLARK COUNTY, WASHINGTON",
    note: "Zona lompatan Cooper pada malam badai 24 Nov 1971.",
    ready: true,
  },
  "catatanTebusanDiSeattle": {
    photo: { src: assetUrl(photo5), credit: "Roy Rose", license: "Public domain", position: "center 50%" },
    label: "ARSIP · CATATAN TEBUSAN DI SEATTLE",
    note: "Tuntutan US$200.000 & 4 parasut yang diserahkan FBI.",
    ready: true,
  },
  "uangDiTepiColumbia1980": {
    photo: { src: assetUrl(photo6), credit: "Roy Rose", license: "Public domain", position: "center 50%" },
    label: "ARSIP · UANG DI TEPI COLUMBIA (1980)",
    note: "Lembaran US$20 ditemukan anak-anak di bank sungai — kaitannya diperdebatkan.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "dBCooper",
  "bab-1": "williamJRataczak",
  "bab-2": "boeing727LangitWashington",
  "bab-3": "hutanClarkCountyWashington",
  "bab-4": "catatanTebusanDiSeattle",
  "bab-5": "uangDiTepiColumbia1980",
  "vonis": "dBCooper",
  "sesudahnya": "williamJRataczak"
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
