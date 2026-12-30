import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/mark-personette.jpg";
import photo2 from "../assets/photos/marissa-harvey.jpg";
import photo3 from "../assets/photos/sutro-heights-park-san-francisco.jpg";
import photo4 from "../assets/photos/dna-pada-permen-karet-kering.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "markPersonette": {
    photo: { src: assetUrl(photo1), credit: "nypost.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · MARK PERSONETTE",
    note: "Terdakwa yang divonis juri bersalah atas pembunuhan 1978 pada 2025.",
    ready: true,
  },
  "marissaHarvey": {
    photo: { src: assetUrl(photo2), credit: "nypost.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · MARISSA HARVEY",
    note: "Korban berusia 15 tahun, ditemukan tewas di Sutro Heights Park pada 1978.",
    ready: true,
  },
  "sutroHeightsParkSanFrancisco": {
    photo: { src: assetUrl(photo3), credit: "www.parksconservancy.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · SUTRO HEIGHTS PARK, SAN FRANCISCO",
    note: "Lokasi ditemukannya korban dan bukti daun berdarah serta anting korban.",
    ready: true,
  },
  "dnaPadaPermenKaretKering": {
    photo: { src: assetUrl(photo4), credit: "www.unilad.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · DNA PADA PERMEN KARET KERING",
    note: "Sampel DNA pada sepotong permen karet yang ditemukan menempel di punggung korban.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "markPersonette",
  "bab-1": "marissaHarvey",
  "bab-2": "sutroHeightsParkSanFrancisco",
  "bab-3": "dnaPadaPermenKaretKering",
  "bab-4": "markPersonette",
  "vonis": "marissaHarvey",
  "sesudahnya": "sutroHeightsParkSanFrancisco"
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
