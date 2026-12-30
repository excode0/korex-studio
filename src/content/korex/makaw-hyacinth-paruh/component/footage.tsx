import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/makaw-hyacinth-raksasa.webp";
import photo2 from "../assets/photos/kacang-palma-keras.jpg";
import photo3 from "../assets/photos/hutan-palma-brasil-bolivia.jpg";
import photo4 from "../assets/photos/kekuatan-gigitan-hyacinth.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "makawHyacinthRaksasa": {
    photo: { src: assetUrl(photo1), credit: "aqua.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · MAKAW HYACINTH RAKSASA",
    note: "Burung beo terbesar dunia dari Brasil pemecah kacang palma terkeras dengan paruh gigitan terkuatnya.",
    ready: true,
  },
  "kacangPalmaKeras": {
    photo: { src: assetUrl(photo2), credit: "ru.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KACANG PALMA KERAS",
    note: "Kacang palma sangat keras Amerika Selatan yang hanya dapat dipecahkan paruh hyacinth makanan utamanya.",
    ready: true,
  },
  "hutanPalmaBrasilBolivia": {
    photo: { src: assetUrl(photo3), credit: "au.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · HUTAN PALMA BRASIL BOLIVIA",
    note: "Habitat palma keras tempat makaw hyacinth raksasa memecahkan kacangnya dengan paruh terkuatnya itu.",
    ready: true,
  },
  "kekuatanGigitanHyacinth": {
    photo: { src: assetUrl(photo4), credit: "birdinginsider.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · KEKUATAN GIGITAN HYACINTH",
    note: "Pengukuran ornitologi yang menetapkan gigitan paruh hyacinth terkuat di antara burung beo keluarga beo besar.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "makawHyacinthRaksasa",
  "bab-1": "kacangPalmaKeras",
  "bab-2": "hutanPalmaBrasilBolivia",
  "bab-3": "kekuatanGigitanHyacinth",
  "bab-4": "makawHyacinthRaksasa",
  "vonis": "kacangPalmaKeras",
  "sesudahnya": "hutanPalmaBrasilBolivia"
};

export function pickFootage(_c: CaseSeed, chapter: Chapter, salt = 0, chapterId?: string): FootagePick {
  const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  for (const cue of chapter.cues ?? []) {
    const want = norm(cue.asset.label);
    if (!want) continue;
    for (const v of Object.values(PHOTOS)) {
      const lab = norm(v.label.replace(/^(TOKOH|ARSIP)\s*·\s*/, ""));
      if (lab && (lab === want || lab.includes(want) || want.includes(lab))) return v;
    }
  }
  const key = chapterId ?? chapter.id;
  const mapped = BY_CHAPTER[key];
  if (mapped) return PHOTOS[mapped];
  const keys = Object.keys(PHOTOS) as Array<keyof typeof PHOTOS>;
  return PHOTOS[keys[Math.abs(salt) % keys.length]];
}

export function Footage({ c, chapter, chapterId, salt = 0, ...rest }: FootageProps) {
  const pick = pickFootage(c, chapter, salt, chapterId);
  return <KOFootagePlate {...rest} slug={c.slug} chapterId={chapterId ?? chapter.id} photo={pick.photo} label={pick.label} note={pick.note}
      placeholder={pick.ready === false}
      filename={`src/content/korex/${c.slug}/assets/${chapterId ?? chapter.id}.mp4`} />;
}
