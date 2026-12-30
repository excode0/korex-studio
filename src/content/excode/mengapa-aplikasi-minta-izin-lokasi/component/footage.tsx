import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/sistem-izin-android-dan-ios.png";
import photo2 from "../assets/photos/pengguna-ponsel.jpg";
import photo3 from "../assets/photos/pengaturan-ponsel.webp";
import photo4 from "../assets/photos/panel-izin-per-aplikasi.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "sistemIzinAndroidDanIos": {
    photo: { src: assetUrl(photo1), credit: "checkbuster.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SISTEM IZIN ANDROID DAN IOS",
    note: "Dua platform yang membagi lokasi menjadi presisi GPS dan perkiraan area kasar untuk aplikasi.",
    ready: true,
  },
  "penggunaPonsel": {
    photo: { src: assetUrl(photo2), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PENGGUNA PONSEL",
    note: "Pemilik keputusan yang menentukan seberapa akurat lokasi boleh dibagikan.",
    ready: true,
  },
  "pengaturanPonsel": {
    photo: { src: assetUrl(photo3), credit: "www.aura.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PENGATURAN PONSEL",
    note: "Tempat izin lokasi tiap aplikasi dapat ditinjau dan dicabut kapan saja.",
    ready: true,
  },
  "panelIzinPerAplikasi": {
    photo: { src: assetUrl(photo4), credit: "www.airdroid.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PANEL IZIN PER APLIKASI",
    note: "Daftar aplikasi yang memiliki akses lokasi pada pengaturan privasi ponsel.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "sistemIzinAndroidDanIos",
  "bab-1": "penggunaPonsel",
  "bab-2": "pengaturanPonsel",
  "bab-3": "panelIzinPerAplikasi",
  "bab-4": "sistemIzinAndroidDanIos",
  "vonis": "penggunaPonsel",
  "sesudahnya": "pengaturanPonsel"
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
