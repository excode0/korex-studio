import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/muchamad-ryan-abdullah.webp";
import photo2 from "../assets/photos/korban-jombang.jpg";
import photo3 from "../assets/photos/jombang-jawa-timur.jpg";
import photo4 from "../assets/photos/vonis-mati-ryan.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "muchamadRyanAbdullah": {
    photo: { src: assetUrl(photo1), credit: "intisari.grid.id", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · MUCHAMAD RYAN ABDULLAH",
    note: "Terpidana mati pembunuh belasan korban Jombang yang dieksekusi regu tembak pada 2015.",
    ready: true,
  },
  "korbanJombang": {
    photo: { src: assetUrl(photo2), credit: "regional.kompas.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KORBAN JOMBANG",
    note: "Belasan anak dan dewasa korban Ryan di Jombang dan sekitarnya antara 2008 dan 2009.",
    ready: true,
  },
  "jombangJawaTimur": {
    photo: { src: assetUrl(photo3), credit: "en.wikipedia.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · JOMBANG, JAWA TIMUR",
    note: "Kabupaten tempat Ryan memikat dan membunuh belasan korbannya antara 2008 dan 2009.",
    ready: true,
  },
  "vonisMatiRyan": {
    photo: { src: assetUrl(photo4), credit: "www.antaranews.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · VONIS MATI RYAN",
    note: "Putusan pengadilan Indonesia yang diikuti eksekusi Ryan pada Juli 2015.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "muchamadRyanAbdullah",
  "bab-1": "korbanJombang",
  "bab-2": "jombangJawaTimur",
  "bab-3": "vonisMatiRyan",
  "bab-4": "muchamadRyanAbdullah",
  "vonis": "korbanJombang",
  "sesudahnya": "jombangJawaTimur"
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
