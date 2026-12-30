import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/john-reginald-halliday-christie.webp";
import photo2 from "../assets/photos/timothy-evans.jpg";
import photo3 from "../assets/photos/10-rillington-place-london.jpg";
import photo4 from "../assets/photos/vonis-mati-christie-1953.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "johnReginaldHallidayChristie": {
    photo: { src: assetUrl(photo1), credit: "murderpedia.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · JOHN REGINALD HALLIDAY CHRISTIE",
    note: "Pembunuh enam perempuan Rillington Place yang digantung Inggris pada 1953.",
    ready: true,
  },
  "timothyEvans": {
    photo: { src: assetUrl(photo2), credit: "www.history.co.uk", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · TIMOTHY EVANS",
    note: "Tetangga Christie yang digantung 1950 atas pembunuhan istrinya lalu dipardon 1966 setelah Christie terbongkar.",
    ready: true,
  },
  "10RillingtonPlaceLondon": {
    photo: { src: assetUrl(photo3), credit: "flashbak.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · 10 RILLINGTON PLACE, LONDON",
    note: "Rumah Notting Hill tempat Christie membunuh dan menyembunyikan jasad enam perempuan korbannya 1943–53.",
    ready: true,
  },
  "vonisMatiChristie1953": {
    photo: { src: assetUrl(photo4), credit: "www.rfidjournal.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · VONIS MATI CHRISTIE 1953",
    note: "Putusan pengadilan Inggris atas pembunuhan Ruth Fuerst oleh Christie dengan hukuman gantung.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "johnReginaldHallidayChristie",
  "bab-1": "timothyEvans",
  "bab-2": "10RillingtonPlaceLondon",
  "bab-3": "vonisMatiChristie1953",
  "bab-4": "johnReginaldHallidayChristie",
  "vonis": "timothyEvans",
  "sesudahnya": "10RillingtonPlaceLondon"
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
