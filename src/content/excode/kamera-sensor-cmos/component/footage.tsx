import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/sensor-cmos.jpg";
import photo2 from "../assets/photos/filter-bayer.png";
import photo3 from "../assets/photos/ponsel-dan-kamera-mirrorless.jpg";
import photo4 from "../assets/photos/demosaicing-piksel.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "sensorCmos": {
    photo: { src: assetUrl(photo1), credit: "en.wikipedia.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SENSOR CMOS",
    note: "Chip yang mengubah foton menjadi tegangan di jutaan piksel.",
    ready: true,
  },
  "filterBayer": {
    photo: { src: assetUrl(photo2), credit: "en.wikipedia.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · FILTER BAYER",
    note: "Susunan filter R-G-B di atas piksel untuk merekam warna.",
    ready: true,
  },
  "ponselDanKameraMirrorless": {
    photo: { src: assetUrl(photo3), credit: "www.forbes.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PONSEL DAN KAMERA MIRRORLESS",
    note: "Perangkat yang memakai sensor CMOS sebagai matanya.",
    ready: true,
  },
  "demosaicingPiksel": {
    photo: { src: assetUrl(photo4), credit: "www.hamamatsu.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · DEMOSAICING PIKSEL",
    note: "Proses merekonstruksi warna penuh dari data satu warna per piksel.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "sensorCmos",
  "bab-1": "filterBayer",
  "bab-2": "ponselDanKameraMirrorless",
  "bab-3": "demosaicingPiksel",
  "bab-4": "sensorCmos",
  "vonis": "filterBayer",
  "sesudahnya": "ponselDanKameraMirrorless"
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
