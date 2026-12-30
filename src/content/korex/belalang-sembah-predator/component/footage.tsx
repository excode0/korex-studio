import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/belalang-sembah-penyergap.jpg";
import photo2 from "../assets/photos/kaki-depan-terlipat-sembah.jpg";
import photo3 from "../assets/photos/daun-kebun-dan-hutan-global.jpg";
import photo4 from "../assets/photos/pengamatan-sambaran-belalang-sembah.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "belalangSembahPenyergap": {
    photo: { src: assetUrl(photo1), credit: "www.gardeningknowhow.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · BELALANG SEMBAH PENYERGAP",
    note: "Serangga predator penyergap berkaki depan terlipat berdoa yang menyambar korbannya dalam milidetik kilat di daun-daun kebunnya.",
    ready: true,
  },
  "kakiDepanTerlipatSembah": {
    photo: { src: assetUrl(photo2), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KAKI DEPAN TERLIPAT SEMBAH",
    note: "Kaki depan berduri berengsel belalang sembah yang terlipat berdoa lalu terbuka menyambar menutup mengunci korbannya yang mendekat.",
    ready: true,
  },
  "daunKebunDanHutanGlobal": {
    photo: { src: assetUrl(photo3), credit: "photocontest.smithsonianmag.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · DAUN KEBUN DAN HUTAN GLOBAL",
    note: "Dedaunan tempat belalang sembah penyergap menunggu korbannya mendekat dalam pose berdoa diamnya setiap hari.",
    ready: true,
  },
  "pengamatanSambaranBelalangSembah": {
    photo: { src: assetUrl(photo4), credit: "www.thoughtco.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PENGAMATAN SAMBARAN BELALANG SEMBAH",
    note: "Dokumentasi kecepatan sambaran kaki depan dan penglihatan stereoskopik belalang sembah yang diukur entomologinya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "belalangSembahPenyergap",
  "bab-1": "kakiDepanTerlipatSembah",
  "bab-2": "daunKebunDanHutanGlobal",
  "bab-3": "pengamatanSambaranBelalangSembah",
  "bab-4": "belalangSembahPenyergap",
  "vonis": "kakiDepanTerlipatSembah",
  "sesudahnya": "daunKebunDanHutanGlobal"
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
