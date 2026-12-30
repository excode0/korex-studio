import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/air-di-tikungan-luar.jpg";
import photo2 from "../assets/photos/endapan-sisi-dalam.jpg";
import photo3 from "../assets/photos/sungai-dataran-rendah.jpg";
import photo4 from "../assets/photos/peta-sungai-historis.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "airDiTikunganLuar": {
    photo: { src: assetUrl(photo1), credit: "culturetaste.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · AIR DI TIKUNGAN LUAR",
    note: "Arus tercepat sungai pada belokan yang mengikis tebing luarnya terus-menerus.",
    ready: true,
  },
  "endapanSisiDalam": {
    photo: { src: assetUrl(photo2), credit: "www.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · ENDAPAN SISI DALAM",
    note: "Lumpur yang diendapkan air lambat di tikungan dalam sungai berkelok.",
    ready: true,
  },
  "sungaiDataranRendah": {
    photo: { src: assetUrl(photo3), credit: "mammothmemory.net", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · SUNGAI DATARAN RENDAH",
    note: "Lingkungan datar tempat meander besar terbentuk bebas selama ribuan tahun.",
    ready: true,
  },
  "petaSungaiHistoris": {
    photo: { src: assetUrl(photo4), credit: "ca.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PETA SUNGAI HISTORIS",
    note: "Arsip perubahan jalur sungai yang merekam pertumbuhan belokan dari era ke era.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "airDiTikunganLuar",
  "bab-1": "endapanSisiDalam",
  "bab-2": "sungaiDataranRendah",
  "bab-3": "petaSungaiHistoris",
  "bab-4": "airDiTikunganLuar",
  "vonis": "endapanSisiDalam",
  "sesudahnya": "sungaiDataranRendah"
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
