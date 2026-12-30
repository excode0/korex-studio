import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/titan-arum-raksasa.jpg";
import photo2 from "../assets/photos/kumbang-bangkai-penyerbuk.jpg";
import photo3 from "../assets/photos/hutan-hujan-sumatera.jpg";
import photo4 from "../assets/photos/mekar-titan-arum-langka.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "titanArumRaksasa": {
    photo: { src: assetUrl(photo1), credit: "www.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · TITAN ARUM RAKSASA",
    note: "Tumbuhan berbunga tertinggi Sumatera setinggi tiga meter yang mekar dengan bau bangkai kuat menarik kumbangnya.",
    ready: true,
  },
  "kumbangBangkaiPenyerbuk": {
    photo: { src: assetUrl(photo2), credit: "imgur.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KUMBANG BANGKAI PENYERBUK",
    note: "Kumbang pemakan bangkai yang tertipu bau busuk titan arum menjadi penyerbuk bunga raksasanya itu.",
    ready: true,
  },
  "hutanHujanSumatera": {
    photo: { src: assetUrl(photo3), credit: "ru.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · HUTAN HUJAN SUMATERA",
    note: "Hutan hujan barat Sumatera habitat asli titan arum raksasa berbau bangkai yang langka mekarnya.",
    ready: true,
  },
  "mekarTitanArumLangka": {
    photo: { src: assetUrl(photo4), credit: "ca.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · MEKAR TITAN ARUM LANGKA",
    note: "Dokumentasi pembungaan titan arum yang hanya berlangsung dua hingga tiga hari dalam beberapa tahun sekali.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "titanArumRaksasa",
  "bab-1": "kumbangBangkaiPenyerbuk",
  "bab-2": "hutanHujanSumatera",
  "bab-3": "mekarTitanArumLangka",
  "bab-4": "titanArumRaksasa",
  "vonis": "kumbangBangkaiPenyerbuk",
  "sesudahnya": "hutanHujanSumatera"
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
