import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/joran-van-der-sloot.png";
import photo2 from "../assets/photos/pengakuan-2023-di-sidang-as.jpg";
import photo3 from "../assets/photos/vonis-peru-28-tahun-flores.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "joranVanDerSloot": {
    photo: { src: assetUrl(photo1), credit: "Shelby County", license: "Public domain", position: "center 18%" },
    label: "TOKOH · JORAN VAN DER SLOOT",
    note: "Divonis 28 tahun atas pembunuhan Stephany Flores; mengaku Holloway 2023 (bukan vonis).",
    ready: true,
  },
  "pengakuan2023DiSidangAs": {
    photo: { src: assetUrl(photo2), credit: "Shelby County", license: "Public domain", position: "center 50%" },
    label: "ARSIP · PENGAKUAN 2023 DI SIDANG AS",
    note: "Pernyataan van der Sloot mengaku membunuh Holloway (bukan putusan).",
    ready: true,
  },
  "vonisPeru28TahunFlores": {
    photo: { src: assetUrl(photo3), credit: "Shelby County", license: "Public domain", position: "center 50%" },
    label: "ARSIP · VONIS PERU 28 TAHUN (FLORES)",
    note: "Putusan atas pembunuhan Stephany Flores — perkara berbeda.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "joranVanDerSloot",
  "bab-1": "pengakuan2023DiSidangAs",
  "bab-2": "vonisPeru28TahunFlores",
  "bab-3": "joranVanDerSloot",
  "bab-4": "pengakuan2023DiSidangAs",
  "bab-5": "vonisPeru28TahunFlores",
  "vonis": "joranVanDerSloot",
  "sesudahnya": "pengakuan2023DiSidangAs"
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
