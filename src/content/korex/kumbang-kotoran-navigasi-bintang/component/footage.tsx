import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/kumbang-kotoran-afrika.jpg";
import photo2 from "../assets/photos/bima-sakti-langit-malam.jpg";
import photo3 from "../assets/photos/savana-afrika-selatan-malam-hari.jpg";
import photo4 from "../assets/photos/eksperimen-topi-kumbang-2013.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "kumbangKotoranAfrika": {
    photo: { src: assetUrl(photo1), credit: "www.rhinorest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KUMBANG KOTORAN AFRIKA",
    note: "Kumbang dung Afrika pengguling bola kotoran yang menavigasi pulang memakai pita cahaya Bima Sakti malamnya.",
    ready: true,
  },
  "bimaSaktiLangitMalam": {
    photo: { src: assetUrl(photo2), credit: "www.space.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · BIMA SAKTI LANGIT MALAM",
    note: "Pita cahaya galaksi terang yang menjadi kompas langit kumbang kotoran menggulingkan bolanya lurus.",
    ready: true,
  },
  "savanaAfrikaSelatanMalamHari": {
    photo: { src: assetUrl(photo3), credit: "www.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · SAVANA AFRIKA SELATAN MALAM HARI",
    note: "Padang malam tempat kumbang dung menggulingkan bola kotorannya lurus pulang ke liang bawah tanahnya.",
    ready: true,
  },
  "eksperimenTopiKumbang2013": {
    photo: { src: assetUrl(photo4), credit: "interestingengineering.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · EKSPERIMEN TOPI KUMBANG 2013",
    note: "Percobaan laboratorium dengan topi penutup langit yang membuktikan ketergantungan navigasi kumbang pada Bima Sakti.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "kumbangKotoranAfrika",
  "bab-1": "bimaSaktiLangitMalam",
  "bab-2": "savanaAfrikaSelatanMalamHari",
  "bab-3": "eksperimenTopiKumbang2013",
  "bab-4": "kumbangKotoranAfrika",
  "vonis": "bimaSaktiLangitMalam",
  "sesudahnya": "savanaAfrikaSelatanMalamHari"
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
