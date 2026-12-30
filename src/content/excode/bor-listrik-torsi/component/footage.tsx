import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/kopling-pembatas-torsi.jpg";
import photo2 from "../assets/photos/girboks-planet-bor.jpg";
import photo3 from "../assets/photos/bengkel-rumah-dan-tukang-kayu.jpg";
import photo4 from "../assets/photos/cincin-angka-torsi-bor.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "koplingPembatasTorsi": {
    photo: { src: assetUrl(photo1), credit: "tsubaki.ca", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KOPLING PEMBATAS TORSI",
    note: "Mekanisme selip bor yang membatasi kekuatan pengencangan sekrup hingga angka torsi yang dipilih penggunanya.",
    ready: true,
  },
  "girboksPlanetBor": {
    photo: { src: assetUrl(photo2), credit: "www.sogears.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · GIRBOKS PLANET BOR",
    note: "Sistem roda gigi reduksi yang mengubah putaran motor tinggi menjadi torsi besar mata bornya.",
    ready: true,
  },
  "bengkelRumahDanTukangKayu": {
    photo: { src: assetUrl(photo3), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · BENGKEL RUMAH DAN TUKANG KAYU",
    note: "Tempat bor listrik memasang sekrup dan melubangi kayu dengan torsi yang diatur penggunanya.",
    ready: true,
  },
  "cincinAngkaTorsiBor": {
    photo: { src: assetUrl(photo4), credit: "www.trendhim.co.uk", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · CINCIN ANGKA TORSI BOR",
    note: "Pengatur putar di badan bor yang memilih batas torsi selip kopling untuk pengencangan sekrupnya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "koplingPembatasTorsi",
  "bab-1": "girboksPlanetBor",
  "bab-2": "bengkelRumahDanTukangKayu",
  "bab-3": "cincinAngkaTorsiBor",
  "bab-4": "koplingPembatasTorsi",
  "vonis": "girboksPlanetBor",
  "sesudahnya": "bengkelRumahDanTukangKayu"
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
  return <EXFootagePlate {...rest} slug={c.slug} chapterId={chapterId ?? chapter.id} photo={pick.photo} label={pick.label} note={pick.note}
      placeholder={pick.ready === false}
      filename={`src/content/excode/${c.slug}/assets/${chapterId ?? chapter.id}.mp4`} />;
}
