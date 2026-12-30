import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/yang-xinhai.jpg";
import photo2 from "../assets/photos/desa-pedesaan-tiongkok.jpg";
import photo3 from "../assets/photos/henan-dan-provinsi-tetangga.jpg";
import photo4 from "../assets/photos/pengakuan-yang-xinhai.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "yangXinhai": {
    photo: { src: assetUrl(photo1), credit: "allthatsinteresting.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · YANG XINHAI",
    note: "Pengembara Tiongkok pengaku 65 pembunuhan yang dieksekusi pada Februari 2004.",
    ready: true,
  },
  "desaPedesaanTiongkok": {
    photo: { src: assetUrl(photo2), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · DESA PEDESAAN TIONGKOK",
    note: "Rumah-rumah pedesaan empat provinsi tempat Yang membunuh korbannya berjalan kaki 2000–03.",
    ready: true,
  },
  "henanDanProvinsiTetangga": {
    photo: { src: assetUrl(photo3), credit: "peakvisor.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · HENAN DAN PROVINSI TETANGGA",
    note: "Empat provinsi Tiongkok tempat Yang Xinhai berkelana membunuh antara 2000 dan 2003.",
    ready: true,
  },
  "pengakuanYangXinhai": {
    photo: { src: assetUrl(photo4), credit: "murderpedia.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PENGAKUAN YANG XINHAI",
    note: "Pengakuan 65 pembunuhan Yang kepada penyidik polisi Tiongkok pada 2003 setelah penangkapannya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "yangXinhai",
  "bab-1": "desaPedesaanTiongkok",
  "bab-2": "henanDanProvinsiTetangga",
  "bab-3": "pengakuanYangXinhai",
  "bab-4": "yangXinhai",
  "vonis": "desaPedesaanTiongkok",
  "sesudahnya": "henanDanProvinsiTetangga"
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
