import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/pohon-ek-hotel-spesies.jpg";
import photo2 from "../assets/photos/biji-ek-makanan-hutan.jpg";
import photo3 from "../assets/photos/hutan-temperate-utara.jpg";
import photo4 from "../assets/photos/keanekaragaman-pohon-ek.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "pohonEkHotelSpesies": {
    photo: { src: assetUrl(photo1), credit: "www.freepik.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · POHON EK HOTEL SPESIES",
    note: "Pohon temperate terkaya ekologis yang menampung ribuan spesies serangga burung jamur dalam satu pohon dewasanya saja.",
    ready: true,
  },
  "bijiEkMakananHutan": {
    photo: { src: assetUrl(photo2), credit: "uk.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · BIJI EK MAKANAN HUTAN",
    note: "Buah acorn pohon ek menjadi makanan vital tupai rusa dan burung-burung hutan temperate sepanjang musim gugurnya.",
    ready: true,
  },
  "hutanTemperateUtara": {
    photo: { src: assetUrl(photo3), credit: "www.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · HUTAN TEMPERATE UTARA",
    note: "Hutan iklim sedang tempat pohon-pohon ek menjadi hotel ribuan spesies sepanjang tahun ekologinya.",
    ready: true,
  },
  "keanekaragamanPohonEk": {
    photo: { src: assetUrl(photo4), credit: "www.oneearth.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · KEANEKARAGAMAN POHON EK",
    note: "Studi ekologi yang mencatat ratusan hingga ribuan spesies organisme yang bergantung pada satu pohon ek dewasa.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "pohonEkHotelSpesies",
  "bab-1": "bijiEkMakananHutan",
  "bab-2": "hutanTemperateUtara",
  "bab-3": "keanekaragamanPohonEk",
  "bab-4": "pohonEkHotelSpesies",
  "vonis": "bijiEkMakananHutan",
  "sesudahnya": "hutanTemperateUtara"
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
