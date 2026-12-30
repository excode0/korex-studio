import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/kumbang-badak-jantan.jpg";
import photo2 from "../assets/photos/tanduk-pengungkit-kumbang.webp";
import photo3 from "../assets/photos/hutan-tropis-asia-dan-amerika.jpg";
import photo4 from "../assets/photos/uji-angkat-kumbang-badak.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "kumbangBadakJantan": {
    photo: { src: assetUrl(photo1), credit: "www.britannica.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KUMBANG BADAK JANTAN",
    note: "Kumbang terberat Bumi yang tanduknya mengangkat 850 kali berat tubuhnya dalam uji laboratorium.",
    ready: true,
  },
  "tandukPengungkitKumbang": {
    photo: { src: assetUrl(photo2), credit: "insect-books.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · TANDUK PENGUNGKIT KUMBANG",
    note: "Tanduk bercabang kepala jantan yang menjadi tuas pengangkat dan senjata perebutan betinanya.",
    ready: true,
  },
  "hutanTropisAsiaDanAmerika": {
    photo: { src: assetUrl(photo3), credit: "www.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · HUTAN TROPIS ASIA DAN AMERIKA",
    note: "Habitat pohon busuk tempat kumbang badak raksasa hidup memperebutkan betina dengan tanduknya.",
    ready: true,
  },
  "ujiAngkatKumbangBadak": {
    photo: { src: assetUrl(photo4), credit: "www.animalsaroundtheglobe.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · UJI ANGKAT KUMBANG BADAK",
    note: "Percobaan laboratorium yang mengukur rasio beban 850 kali berat tubuh kumbang badak jantan.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "kumbangBadakJantan",
  "bab-1": "tandukPengungkitKumbang",
  "bab-2": "hutanTropisAsiaDanAmerika",
  "bab-3": "ujiAngkatKumbangBadak",
  "bab-4": "kumbangBadakJantan",
  "vonis": "tandukPengungkitKumbang",
  "sesudahnya": "hutanTropisAsiaDanAmerika"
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
