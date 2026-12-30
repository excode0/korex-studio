import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/juana-barraza-samperio.jpg";
import photo2 from "../assets/photos/perempuan-lansia-mexico-city.jpg";
import photo3 from "../assets/photos/mexico-city.jpg";
import photo4 from "../assets/photos/putusan-2006.webp";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "juanaBarrazaSamperio": {
    photo: { src: assetUrl(photo1), credit: "www.goodto.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · JUANA BARRAZA SAMPERIO",
    note: "Terpidana 16 pembunuhan lansia Mexico City yang divonis 2006.",
    ready: true,
  },
  "perempuanLansiaMexicoCity": {
    photo: { src: assetUrl(photo2), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PEREMPUAN LANSIA MEXICO CITY",
    note: "Kelompok korban rentan yang menjadi target Barraza menyamar sebagai petugas.",
    ready: true,
  },
  "mexicoCity": {
    photo: { src: assetUrl(photo3), credit: "www.inmexico.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · MEXICO CITY",
    note: "Ibu kota tempat Barraza memburu korban lansianya selama bertahun-tahun sebelum 2006.",
    ready: true,
  },
  "putusan2006": {
    photo: { src: assetUrl(photo4), credit: "biographs.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PUTUSAN 2006",
    note: "Vonis 16 pembunuhan dengan total hukuman sekitar 759 tahun.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "juanaBarrazaSamperio",
  "bab-1": "perempuanLansiaMexicoCity",
  "bab-2": "mexicoCity",
  "bab-3": "putusan2006",
  "bab-4": "juanaBarrazaSamperio",
  "vonis": "perempuanLansiaMexicoCity",
  "sesudahnya": "mexicoCity"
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
