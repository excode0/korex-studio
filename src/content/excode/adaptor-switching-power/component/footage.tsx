import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/transistor-switching-adaptor.png";
import photo2 from "../assets/photos/transformator-ferit-adaptor.jpg";
import photo3 from "../assets/photos/adaptor-laptop-harian-pengguna.jpg";
import photo4 from "../assets/photos/umpan-balik-tegangan-keluar.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "transistorSwitchingAdaptor": {
    photo: { src: assetUrl(photo1), credit: "www.elprocus.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · TRANSISTOR SWITCHING ADAPTOR",
    note: "Sakelar elektronik adaptor yang memotong-motong tegangan DC tinggi ribuan kali per detik ke transformator ferit mungilnya.",
    ready: true,
  },
  "transformatorFeritAdaptor": {
    photo: { src: assetUrl(photo2), credit: "www.vigortronix.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · TRANSFORMATOR FERIT ADAPTOR",
    note: "Inti ferit mungil adaptor switching yang menurunkan tegangan potongan tinggi menjadi DC rendah stabil laptop penggunanya.",
    ready: true,
  },
  "adaptorLaptopHarianPengguna": {
    photo: { src: assetUrl(photo3), credit: "www.jaycar.com.au", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · ADAPTOR LAPTOP HARIAN PENGGUNA",
    note: "Batu bata hitam pengisi daya laptop yang switching frekuensi tingginya mengubah listrik jaringan menjadi DC stabil setiap hari.",
    ready: true,
  },
  "umpanBalikTeganganKeluar": {
    photo: { src: assetUrl(photo4), credit: "www.powersystemsdesign.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · UMPAN BALIK TEGANGAN KELUAR",
    note: "Sirkuit pengatur otomatis yang menjaga tegangan DC keluar adaptor tetap stabil pada nilai nominal laptop penggunanya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "transistorSwitchingAdaptor",
  "bab-1": "transformatorFeritAdaptor",
  "bab-2": "adaptorLaptopHarianPengguna",
  "bab-3": "umpanBalikTeganganKeluar",
  "bab-4": "transistorSwitchingAdaptor",
  "vonis": "transformatorFeritAdaptor",
  "sesudahnya": "adaptorLaptopHarianPengguna"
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
