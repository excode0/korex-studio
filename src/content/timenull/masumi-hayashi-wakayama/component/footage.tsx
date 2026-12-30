import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/masumi-hayashi.jpg";
import photo2 from "../assets/photos/kari-festival-wakayama.jpg";
import photo3 from "../assets/photos/wakayama-jepang.jpg";
import photo4 from "../assets/photos/vonis-mati-2002.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "masumiHayashi": {
    photo: { src: assetUrl(photo1), credit: "www.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · MASUMI HAYASHI",
    note: "Terpidana mati peracunan kari Wakayama yang dieksekusi gantung Jepang pada 2008.",
    ready: true,
  },
  "kariFestivalWakayama": {
    photo: { src: assetUrl(photo2), credit: "www.podchaser.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KARI FESTIVAL WAKAYAMA",
    note: "Pot kari festival musim panas yang dicampur arsenik dan menewaskan empat pemakannya pada 1998.",
    ready: true,
  },
  "wakayamaJepang": {
    photo: { src: assetUrl(photo3), credit: "edition.cnn.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · WAKAYAMA, JEPANG",
    note: "Prefektur tempat festival musim panas beracun kari itu digelar pada Juli 1998.",
    ready: true,
  },
  "vonisMati2002": {
    photo: { src: assetUrl(photo4), credit: "de.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · VONIS MATI 2002",
    note: "Putusan pengadilan Jepang atas empat pembunuhan peracunan kari Hayashi.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "masumiHayashi",
  "bab-1": "kariFestivalWakayama",
  "bab-2": "wakayamaJepang",
  "bab-3": "vonisMati2002",
  "bab-4": "masumiHayashi",
  "vonis": "kariFestivalWakayama",
  "sesudahnya": "wakayamaJepang"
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
  return <TNFootagePlate {...rest} slug={c.slug} chapterId={chapterId ?? chapter.id} photo={pick.photo} label={pick.label} note={pick.note}
      filename={`src/content/timenull/${c.slug}/assets/${chapterId ?? chapter.id}.mp4`} />;
}
