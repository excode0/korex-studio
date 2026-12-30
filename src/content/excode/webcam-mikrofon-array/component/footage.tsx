import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/array-mikrofon-webcam.png";
import photo2 from "../assets/photos/beamforming-suara-webcam.jpg";
import photo3 from "../assets/photos/rapat-video-daring-pengguna.jpg";
import photo4 from "../assets/photos/pemrosesan-sinyal-digital-audio.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "arrayMikrofonWebcam": {
    photo: { src: assetUrl(photo1), credit: "www.mdpi.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · ARRAY MIKROFON WEBCAM",
    note: "Susunan mikrofon jamak tertanam bodi webcam yang sinyal audionya digabungkan digital membentuk beamforming fokus suaranya.",
    ready: true,
  },
  "beamformingSuaraWebcam": {
    photo: { src: assetUrl(photo2), credit: "rfengineer.net", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · BEAMFORMING SUARA WEBCAM",
    note: "Pemrosesan sinyal digital pengarah sensitivitas array yang memfokuskan suara pembicara dan melemahkan bising dari arah lain ruangan panggilan videonya",
    ready: true,
  },
  "rapatVideoDaringPengguna": {
    photo: { src: assetUrl(photo3), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · RAPAT VIDEO DARING PENGGUNA",
    note: "Panggilan video dari rumah kantor tempat array mikrofon webcam memfokuskan suaranya jernih lawan bicaranya.",
    ready: true,
  },
  "pemrosesanSinyalDigitalAudio": {
    photo: { src: assetUrl(photo4), credit: "5gworldpro.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PEMROSESAN SINYAL DIGITAL AUDIO",
    note: "Algoritma penunda dan penjumlahan sinyal mikrofon jamak yang membentuk pola sensitivitas arah suara di depannya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "arrayMikrofonWebcam",
  "bab-1": "beamformingSuaraWebcam",
  "bab-2": "rapatVideoDaringPengguna",
  "bab-3": "pemrosesanSinyalDigitalAudio",
  "bab-4": "arrayMikrofonWebcam",
  "vonis": "beamformingSuaraWebcam",
  "sesudahnya": "rapatVideoDaringPengguna"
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
