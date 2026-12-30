import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/coelacanth-latimeria-hidup.jpg";
import photo2 from "../assets/photos/sirip-daging-coelacanth.jpg";
import photo3 from "../assets/photos/laut-dalam-afrika-selatan-indonesia.jpg";
import photo4 from "../assets/photos/penemuan-coelacanth-1938.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "coelacanthLatimeriaHidup": {
    photo: { src: assetUrl(photo1), credit: "www.sciencefocus.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · COELACANTH LATIMERIA HIDUP",
    note: "Ikan bersirip daging purba ditemukan hidup nelayan Afrika Selatan 1938 setelah dianggap punah 66 juta tahun.",
    ready: true,
  },
  "siripDagingCoelacanth": {
    photo: { src: assetUrl(photo2), credit: "bio.wikisort.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SIRIP DAGING COELACANTH",
    note: "Sirip lentur berdaging coelacanth yang bergerak seperti lengan berkaki empat purba di dasar laut dalamnya.",
    ready: true,
  },
  "lautDalamAfrikaSelatanIndonesia": {
    photo: { src: assetUrl(photo3), credit: "gombessa-expeditions.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · LAUT DALAM AFRIKA SELATAN INDONESIA",
    note: "Perairan dalam tempat populasi-populasi coelacanth hidup yang ditemukan ilmuwan pada 1938 dan 1997 itu.",
    ready: true,
  },
  "penemuanCoelacanth1938": {
    photo: { src: assetUrl(photo4), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PENEMUAN COELACANTH 1938",
    note: "Penangkapan nelayan muara Chalumna Afrika Selatan yang membuka sensasi ikan fosil hidup Latimeria chalumnae itu.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "coelacanthLatimeriaHidup",
  "bab-1": "siripDagingCoelacanth",
  "bab-2": "lautDalamAfrikaSelatanIndonesia",
  "bab-3": "penemuanCoelacanth1938",
  "bab-4": "coelacanthLatimeriaHidup",
  "vonis": "siripDagingCoelacanth",
  "sesudahnya": "lautDalamAfrikaSelatanIndonesia"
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
