import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/h-h-holmes.jpg";
import photo2 from "../assets/photos/benjamin-pitezel.jpg";
import photo3 from "../assets/photos/chicago-illinois.jpg";
import photo4 from "../assets/photos/pengakuan-sembilan-pembunuhan.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "hHHolmes": {
    photo: { src: assetUrl(photo1), credit: "Unknown author Unknown author", license: "Public domain", position: "center 18%" },
    label: "TOKOH · H. H. HOLMES",
    note: "Terpidana mati Philadelphia atas pembunuhan Benjamin Pitezel, dieksekusi 1896.",
    ready: true,
  },
  "benjaminPitezel": {
    photo: { src: assetUrl(photo2), credit: "Unknown author Unknown author", license: "Public domain", position: "center 18%" },
    label: "TOKOH · BENJAMIN PITEZEL",
    note: "Korban yang dakwaan pembunuhannya menjadi dasar vonis mati Holmes.",
    ready: true,
  },
  "chicagoIllinois": {
    photo: { src: assetUrl(photo3), credit: "File:Chicago River ferry.jpg : John Picken derivative work: Georgfotoart", license: "CC BY 2.0", position: "center 50%" },
    label: "ARSIP · CHICAGO, ILLINOIS",
    note: "Lokasi hotel tiga lantai Holmes yang dibangun untuk Pameran Dunia 1893.",
    ready: true,
  },
  "pengakuanSembilanPembunuhan": {
    photo: { src: assetUrl(photo4), credit: "Unknown author Unknown author", license: "Public domain", position: "center 50%" },
    label: "ARSIP · PENGAKUAN SEMBILAN PEMBUNUHAN",
    note: "Pengakuan tertulis Holmes yang merinci sembilan korban di beberapa kota.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "hHHolmes",
  "bab-1": "benjaminPitezel",
  "bab-2": "chicagoIllinois",
  "bab-3": "pengakuanSembilanPembunuhan",
  "bab-4": "hHHolmes",
  "vonis": "benjaminPitezel",
  "sesudahnya": "chicagoIllinois"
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
