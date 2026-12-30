import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/otak-paus-sperma-terbesar.jpg";
import photo2 from "../assets/photos/organ-spermaceti-paus-sperma.jpg";
import photo3 from "../assets/photos/samudra-dalam-global.jpg";
import photo4 from "../assets/photos/pengukuran-otak-paus-sperma.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "otakPausSpermaTerbesar": {
    photo: { src: assetUrl(photo1), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · OTAK PAUS SPERMA TERBESAR",
    note: "Otak terberat kerajaan hewan seberat delapan kilogram di tengkorak kepala raksasa paus sperma dewasa terbesarnya.",
    ready: true,
  },
  "organSpermacetiPausSperma": {
    photo: { src: assetUrl(photo2), credit: "mysite.du.edu", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · ORGAN SPERMACETI PAUS SPERMA",
    note: "Organ kepala raksasa penampung minyak spermaceti yang menjadi lensa sonar biologis otaknya yang besar itu.",
    ready: true,
  },
  "samudraDalamGlobal": {
    photo: { src: assetUrl(photo3), credit: "ru.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · SAMUDRA DALAM GLOBAL",
    note: "Perairan dalam tempat paus sperma berotak terbesar menyelam berburu cumi raksasa dengan sonar kliknya.",
    ready: true,
  },
  "pengukuranOtakPausSperma": {
    photo: { src: assetUrl(photo4), credit: "news.okezone.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PENGUKURAN OTAK PAUS SPERMA",
    note: "Data anatomi yang menetapkan otak paus sperma sebagai yang terberat di antara semua hewan yang diketahui.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "otakPausSpermaTerbesar",
  "bab-1": "organSpermacetiPausSperma",
  "bab-2": "samudraDalamGlobal",
  "bab-3": "pengukuranOtakPausSperma",
  "bab-4": "otakPausSpermaTerbesar",
  "vonis": "organSpermacetiPausSperma",
  "sesudahnya": "samudraDalamGlobal"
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
