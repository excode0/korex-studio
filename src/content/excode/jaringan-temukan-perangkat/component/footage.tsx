import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/pelacak-barang-hilang.jpg";
import photo2 from "../assets/photos/ponsel-asing-pelapor.png";
import photo3 from "../assets/photos/kota-ramai-setiap-hari.jpg";
import photo4 from "../assets/photos/laporan-lokasi-terenkripsi.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "pelacakBarangHilang": {
    photo: { src: assetUrl(photo1), credit: "candid.technology", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PELACAK BARANG HILANG",
    note: "Tag kecil atau ponsel yang memancarkan sinyal Bluetooth berkala untuk ditemukan jaringan.",
    ready: true,
  },
  "ponselAsingPelapor": {
    photo: { src: assetUrl(photo2), credit: "www.marketingscoop.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PONSEL ASING PELAPOR",
    note: "Perangkat orang lain yang meneruskan posisi terenkripsi tanpa tahu pemilik barang itu.",
    ready: true,
  },
  "kotaRamaiSetiapHari": {
    photo: { src: assetUrl(photo3), credit: "ru.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · KOTA RAMAI SETIAP HARI",
    note: "Lautan ponsel asing yang menjadi mata jaringan temukan di tempat umum.",
    ready: true,
  },
  "laporanLokasiTerenkripsi": {
    photo: { src: assetUrl(photo4), credit: "www.semanticscholar.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · LAPORAN LOKASI TERENKRIPSI",
    note: "Paket posisi yang hanya dapat dibuka kunci pemilik barang aslinya di server jaringan.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "pelacakBarangHilang",
  "bab-1": "ponselAsingPelapor",
  "bab-2": "kotaRamaiSetiapHari",
  "bab-3": "laporanLokasiTerenkripsi",
  "bab-4": "pelacakBarangHilang",
  "vonis": "ponselAsingPelapor",
  "sesudahnya": "kotaRamaiSetiapHari"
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
