import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/melinda-loveless.webp";
import photo2 from "../assets/photos/shanda-rene-sharer.jpg";
import photo3 from "../assets/photos/madison-indiana.jpg";
import photo4 from "../assets/photos/vonis-empat-pelaku-berbeda.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "melindaLoveless": {
    photo: { src: assetUrl(photo1), credit: "mycrimelibrary.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · MELINDA LOVELESS",
    note: "Pemimpin kelompok empat gadis terpidana seumur hidup tanpa bebas atas pembunuhan Shanda Sharer Indiana yang wafat dipenjara 2019.",
    ready: true,
  },
  "shandaReneSharer": {
    photo: { src: assetUrl(photo2), credit: "vocal.media", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SHANDA RENE SHARER",
    note: "Gadis dua belas tahun korban penculikan dan pembunuhan kelompok Indiana pada Januari 1992 di Madison.",
    ready: true,
  },
  "madisonIndiana": {
    photo: { src: assetUrl(photo3), credit: "www.nytimes.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · MADISON, INDIANA",
    note: "Kota tempat Sharer diculik dan dibunuh kelompok empat gadis pada Januari 1992 yang menggemparkan Amerika Serikat itu.",
    ready: true,
  },
  "vonisEmpatPelakuBerbeda": {
    photo: { src: assetUrl(photo4), credit: "en-academic.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · VONIS EMPAT PELAKU BERBEDA",
    note: "Putusan pengadilan Indiana berjenjang atas keempat pelaku pembunuhan Sharer dengan hukuman berbeda-beda.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "melindaLoveless",
  "bab-1": "shandaReneSharer",
  "bab-2": "madisonIndiana",
  "bab-3": "vonisEmpatPelakuBerbeda",
  "bab-4": "melindaLoveless",
  "vonis": "shandaReneSharer",
  "sesudahnya": "madisonIndiana"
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
