import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/francis-heaulme.webp";
import photo2 from "../assets/photos/cyrille-bouchman.jpg";
import photo3 from "../assets/photos/montigny-l-s-metz-prancis.jpg";
import photo4 from "../assets/photos/vonis-seumur-hidup-1996.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "francisHeaulme": {
    photo: { src: assetUrl(photo1), credit: "biographs.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · FRANCIS HEAULME",
    note: "Terpidana seumur hidup Prancis atas pembunuhan Cyrille Bouchman usia 12 tahun yang tersangka rangkaian lainnya tak tervonis.",
    ready: true,
  },
  "cyrilleBouchman": {
    photo: { src: assetUrl(photo2), credit: "www.rtl.fr", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · CYRILLE BOUCHMAN",
    note: "Anak dua belas tahun korban pembunuhan Heaulme di Montigny-lès-Metz pada September 1992 yang menjadi dakwaan vonis seumur hidupnya.",
    ready: true,
  },
  "montignyLSMetzPrancis": {
    photo: { src: assetUrl(photo3), credit: "www.france24.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · MONTIGNY-LÈS-METZ, PRANCIS",
    note: "Kota kecil tempat Heaulme membunuh Cyrille Bouchman yang berusia dua belas tahun pada September 1992 sebelum ditangkap.",
    ready: true,
  },
  "vonisSeumurHidup1996": {
    photo: { src: assetUrl(photo4), credit: "www.lejdd.fr", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · VONIS SEUMUR HIDUP 1996",
    note: "Putusan pengadilan Prancis atas pembunuhan Cyrille Bouchman oleh Heaulme dengan seumur hidup.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "francisHeaulme",
  "bab-1": "cyrilleBouchman",
  "bab-2": "montignyLSMetzPrancis",
  "bab-3": "vonisSeumurHidup1996",
  "bab-4": "francisHeaulme",
  "vonis": "cyrilleBouchman",
  "sesudahnya": "montignyLSMetzPrancis"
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
