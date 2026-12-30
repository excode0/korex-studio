import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/larry-eyler.jpg";
import photo2 from "../assets/photos/steven-agan.jpg";
import photo3 from "../assets/photos/illinois-dan-indiana.jpg";
import photo4 from "../assets/photos/vonis-mati-agan-1986.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "larryEyler": {
    photo: { src: assetUrl(photo1), credit: "www.dailymail.co.uk", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · LARRY EYLER",
    note: "Pembunuh jalan raya Illinois terpidana mati pembunuhan Steven Agan yang wafat di penjara pada 1994.",
    ready: true,
  },
  "stevenAgan": {
    photo: { src: assetUrl(photo2), credit: "allthatsinteresting.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · STEVEN AGAN",
    note: "Remaja 16 tahun korban pembunuhan Eyler yang menjadi satu-satunya dakwaan vonis matinya di Illinois.",
    ready: true,
  },
  "illinoisDanIndiana": {
    photo: { src: assetUrl(photo3), credit: "it.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · ILLINOIS DAN INDIANA",
    note: "Dua negara bagian tempat Eyler membunuh dua puluh satu pemuda korbannya antara 1982 dan 1984 di pinggir jalan rayanya.",
    ready: true,
  },
  "vonisMatiAgan1986": {
    photo: { src: assetUrl(photo4), credit: "allthatsinteresting.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · VONIS MATI AGAN 1986",
    note: "Putusan pengadilan Illinois atas pembunuhan Steven Agan oleh Eyler dengan hukuman mati.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "larryEyler",
  "bab-1": "stevenAgan",
  "bab-2": "illinoisDanIndiana",
  "bab-3": "vonisMatiAgan1986",
  "bab-4": "larryEyler",
  "vonis": "stevenAgan",
  "sesudahnya": "illinoisDanIndiana"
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
