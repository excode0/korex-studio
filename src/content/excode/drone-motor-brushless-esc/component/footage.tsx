import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/motor-brushless-drone.jpg";
import photo2 from "../assets/photos/esc-pengatur-kecepatan.jpg";
import photo3 from "../assets/photos/drone-udara-pengguna.jpg";
import photo4 from "../assets/photos/komutasi-elektronik-motor.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "motorBrushlessDrone": {
    photo: { src: assetUrl(photo1), credit: "electricalacademia.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · MOTOR BRUSHLESS DRONE",
    note: "Motor DC tanpa sikat karbon yang rotor magnet permanennya berputar efisien d-drive ESC elektronik presisi penerbangannya.",
    ready: true,
  },
  "escPengaturKecepatan": {
    photo: { src: assetUrl(photo2), credit: "www.tytorobotics.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · ESC PENGATUR KECEPATAN",
    note: "Kontroler elektronik kecepatan yang mengomutasi arus lilitan stator motor drone mengikuti perintah flight controller penerbangannya.",
    ready: true,
  },
  "droneUdaraPengguna": {
    photo: { src: assetUrl(photo3), credit: "ca.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · DRONE UDARA PENGGUNA",
    note: "Pesawat udara kecil yang keempat motor brushless ESC-nya mengangkat dan menstabilkannya terbang setiap misinya.",
    ready: true,
  },
  "komutasiElektronikMotor": {
    photo: { src: assetUrl(photo4), credit: "storage.googleapis.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · KOMUTASI ELEKTRONIK MOTOR",
    note: "Pergantian arus elektronik antar lilitan stator yang menggantikan sikat mekanis pada motor brushless drone modern.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "motorBrushlessDrone",
  "bab-1": "escPengaturKecepatan",
  "bab-2": "droneUdaraPengguna",
  "bab-3": "komutasiElektronikMotor",
  "bab-4": "motorBrushlessDrone",
  "vonis": "escPengaturKecepatan",
  "sesudahnya": "droneUdaraPengguna"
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
