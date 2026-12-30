import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/sensor-piroelektrik-pir.jpg";
import photo2 from "../assets/photos/lensa-fresnel-sensor-gerak.jpg";
import photo3 from "../assets/photos/koridor-dan-garasi-rumah.jpg";
import photo4 from "../assets/photos/radiasi-panas-tubuh-manusia.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "sensorPiroelektrikPir": {
    photo: { src: assetUrl(photo1), credit: "www.circuitspecialists.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SENSOR PIROELEKTRIK PIR",
    note: "Elemen penerima radiasi panas pasif yang mengubah perubahan inframerah tubuh menjadi sinyal pemicu lampu.",
    ready: true,
  },
  "lensaFresnelSensorGerak": {
    photo: { src: assetUrl(photo2), credit: "en.wikipedia.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · LENSA FRESNEL SENSOR GERAK",
    note: "Lensa plastik berlekuk yang membagi bidang pandang sensor gerak menjadi banyak zona deteksi panas.",
    ready: true,
  },
  "koridorDanGarasiRumah": {
    photo: { src: assetUrl(photo3), credit: "uk.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · KORIDOR DAN GARASI RUMAH",
    note: "Tempat sensor PIR menyalakan lampu otomatis saat penghuni bergerak melintasi bidang pandangnya.",
    ready: true,
  },
  "radiasiPanasTubuhManusia": {
    photo: { src: assetUrl(photo4), credit: "www.universityofcalifornia.edu", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · RADIASI PANAS TUBUH MANUSIA",
    note: "Sinyal inframerah hangat yang diterima sensor PIR berubah saat tubuh bergerak melintasi zonanya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "sensorPiroelektrikPir",
  "bab-1": "lensaFresnelSensorGerak",
  "bab-2": "koridorDanGarasiRumah",
  "bab-3": "radiasiPanasTubuhManusia",
  "bab-4": "sensorPiroelektrikPir",
  "vonis": "lensaFresnelSensorGerak",
  "sesudahnya": "koridorDanGarasiRumah"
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
