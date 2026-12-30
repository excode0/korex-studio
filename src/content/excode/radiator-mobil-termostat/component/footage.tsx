import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/termostat-lilin-radiator.jpg";
import photo2 from "../assets/photos/cairan-pendingin-mesin.jpg";
import photo3 from "../assets/photos/mesin-mobil-sehari-hari-perjalanan.jpg";
import photo4 from "../assets/photos/lilin-pemuai-termostat.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "termostatLilinRadiator": {
    photo: { src: assetUrl(photo1), credit: "www.techradar.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · TERMOSTAT LILIN RADIATOR",
    note: "Katup berisi lilin pemuai suhu yang membuka aliran pendingin mobil ke radiator pada sekitar 82 derajat kerjanya.",
    ready: true,
  },
  "cairanPendinginMesin": {
    photo: { src: assetUrl(photo2), credit: "spareto.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · CAIRAN PENDINGIN MESIN",
    note: "Cairan sirkulasi penyeimbang panas mesin yang mengalir ke radiator untuk didinginkan udara perjalanan mobil.",
    ready: true,
  },
  "mesinMobilSehariHariPerjalanan": {
    photo: { src: assetUrl(photo3), credit: "www.hi-techcarcare.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · MESIN MOBIL SEHARI HARI PERJALANAN",
    note: "Ruang mesin yang suhunya dijaga termostat lilin dan radiatornya sepanjang perjalanan harian penggunanya.",
    ready: true,
  },
  "lilinPemuaiTermostat": {
    photo: { src: assetUrl(photo4), credit: "indonesian.alibaba.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · LILIN PEMUAI TERMOSTAT",
    note: "Bahan lilin khusus di dalam termostat yang memuai pada suhu kerjanya mendorong katup radiatornya terbuka.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "termostatLilinRadiator",
  "bab-1": "cairanPendinginMesin",
  "bab-2": "mesinMobilSehariHariPerjalanan",
  "bab-3": "lilinPemuaiTermostat",
  "bab-4": "termostatLilinRadiator",
  "vonis": "cairanPendinginMesin",
  "sesudahnya": "mesinMobilSehariHariPerjalanan"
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
