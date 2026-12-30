import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/sistem-liveness.jpg";
import photo2 from "../assets/photos/foto-dan-video-palsu.jpg";
import photo3 from "../assets/photos/kamera-ponsel.jpg";
import photo4 from "../assets/photos/iso-iec-30107.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "sistemLiveness": {
    photo: { src: assetUrl(photo1), credit: "www.technosidd.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SISTEM LIVENESS",
    note: "Lapisan uji kehidupan yang memeriksa wajah hidup sebelum pengenalan wajah dijalankan.",
    ready: true,
  },
  "fotoDanVideoPalsu": {
    photo: { src: assetUrl(photo2), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · FOTO DAN VIDEO PALSU",
    note: "Artefak presentasi berupa gambar diam atau rekaman yang berusaha meniru pemilik wajah.",
    ready: true,
  },
  "kameraPonsel": {
    photo: { src: assetUrl(photo3), credit: "thebroodle.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · KAMERA PONSEL",
    note: "Sensor utama tempat uji liveness wajah berlangsung dalam keseharian pengguna.",
    ready: true,
  },
  "isoIec30107": {
    photo: { src: assetUrl(photo4), credit: "idnow.io", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · ISO/IEC 30107",
    note: "Standar pengujian ketahanan sistem biometrik terhadap serangan presentasi.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "sistemLiveness",
  "bab-1": "fotoDanVideoPalsu",
  "bab-2": "kameraPonsel",
  "bab-3": "isoIec30107",
  "bab-4": "sistemLiveness",
  "vonis": "fotoDanVideoPalsu",
  "sesudahnya": "kameraPonsel"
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
