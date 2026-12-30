import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/bobot-jaringan.png";
import photo2 from "../assets/photos/backpropagation.jpg";
import photo3 from "../assets/photos/gpu-pusat-data.png";
import photo4 from "../assets/photos/penurunan-kesalahan-latih.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "bobotJaringan": {
    photo: { src: assetUrl(photo1), credit: "www.ibm.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · BOBOT JARINGAN",
    note: "Angka pengatur setiap koneksi yang disesuaikan dari kesalahan prediksi.",
    ready: true,
  },
  "backpropagation": {
    photo: { src: assetUrl(photo2), credit: "serokell.io", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · BACKPROPAGATION",
    note: "Algoritma yang menghitung kontribusi tiap bobot terhadap kesalahan keseluruhan.",
    ready: true,
  },
  "gpuPusatData": {
    photo: { src: assetUrl(photo3), credit: "heimdalsecurity.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · GPU PUSAT DATA",
    note: "Arena pelatihan model besar yang mengulang penyesuaian bobot jutaan kali.",
    ready: true,
  },
  "penurunanKesalahanLatih": {
    photo: { src: assetUrl(photo4), credit: "techvidvan.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PENURUNAN KESALAHAN LATIH",
    note: "Kurva loss yang menurun seiring iterasi pelatihan menunjukkan bobot membaik.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "bobotJaringan",
  "bab-1": "backpropagation",
  "bab-2": "gpuPusatData",
  "bab-3": "penurunanKesalahanLatih",
  "bab-4": "bobotJaringan",
  "vonis": "backpropagation",
  "sesudahnya": "gpuPusatData"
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
