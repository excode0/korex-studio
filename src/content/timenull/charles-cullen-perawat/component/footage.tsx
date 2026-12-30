import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/charles-cullen.jpg";
import photo2 from "../assets/photos/new-jersey-dan-pennsylvania.jpg";
import photo3 from "../assets/photos/pengakuan-bersalah-2004.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "charlesCullen": {
    photo: { src: assetUrl(photo1), credit: "Charles Cullen", license: "CC0", position: "center 18%" },
    label: "TOKOH · CHARLES CULLEN",
    note: "Perawat rumah sakit New Jersey terpidana sebelas pembunuhan resmi yang mengaku empat puluh korban dan menjalani seumur hidup berlapis.",
    ready: true,
  },
  "newJerseyDanPennsylvania": {
    photo: { src: assetUrl(photo2), credit: "Colton, G.W. Fisher, Richard Swainson Davies and Roberts George Russell &amp; Co.", license: "Public domain", position: "center 50%" },
    label: "ARSIP · NEW JERSEY DAN PENNSYLVANIA",
    note: "Dua negara bagian tempat Cullen bekerja sebagai perawat dan membunuh pasien-pasiennya antara 1988 dan 2003.",
    ready: true,
  },
  "pengakuanBersalah2004": {
    photo: { src: assetUrl(photo3), credit: "Charles Cullen", license: "CC0", position: "center 50%" },
    label: "ARSIP · PENGAKUAN BERSALAH 2004",
    note: "Pengakuan resmi Cullen atas sebelas pembunuhan pasien di pengadilan New Jersey dan Pennsylvania.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "charlesCullen",
  "bab-1": "newJerseyDanPennsylvania",
  "bab-2": "charlesCullen",
  "bab-3": "pengakuanBersalah2004",
  "bab-4": "newJerseyDanPennsylvania",
  "vonis": "charlesCullen",
  "sesudahnya": "newJerseyDanPennsylvania"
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
