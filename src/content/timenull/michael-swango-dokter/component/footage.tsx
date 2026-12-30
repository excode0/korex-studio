import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/michael-j-swango.jpg";
import photo2 from "../assets/photos/pasien-rumah-sakit-korban.jpg";
import photo3 from "../assets/photos/ohio-dan-new-york-amerika-serikat.jpg";
import photo4 from "../assets/photos/pengakuan-bersalah-2000.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "michaelJSwango": {
    photo: { src: assetUrl(photo1), credit: "en-academic.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · MICHAEL J. SWANGO",
    note: "Dokter Amerika pengaku 60 pasien terpidana tiga pembunuhan resmi yang wafat di penjara federal 2010.",
    ready: true,
  },
  "pasienRumahSakitKorban": {
    photo: { src: assetUrl(photo2), credit: "www.thefamouspeople.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PASIEN RUMAH SAKIT KORBAN",
    note: "Pasien-pasien rumah sakit Ohio dan New York korban peracunan Swango antara 1983 dan 1993 di unit perawatannya.",
    ready: true,
  },
  "ohioDanNewYorkAmerikaSerikat": {
    photo: { src: assetUrl(photo3), credit: "allthatsinteresting.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · OHIO DAN NEW YORK, AMERIKA SERIKAT",
    note: "Dua negara bagian tempat Swango bekerja sebagai dokter dan membunuh pasien-pasiennya sebelum ditangkap federal.",
    ready: true,
  },
  "pengakuanBersalah2000": {
    photo: { src: assetUrl(photo4), credit: "allthatsinteresting.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PENGAKUAN BERSALAH 2000",
    note: "Pengakuan resmi Swango atas tiga pembunuhan pasien di pengadilan federal Amerika Serikat.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "michaelJSwango",
  "bab-1": "pasienRumahSakitKorban",
  "bab-2": "ohioDanNewYorkAmerikaSerikat",
  "bab-3": "pengakuanBersalah2000",
  "bab-4": "michaelJSwango",
  "vonis": "pasienRumahSakitKorban",
  "sesudahnya": "ohioDanNewYorkAmerikaSerikat"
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
