import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/kunci-enkripsi-disk.jpg";
import photo2 from "../assets/photos/chip-penyimpanan-terenkripsi.png";
import photo3 from "../assets/photos/laptop-dan-ponsel-pengguna.png";
import photo4 from "../assets/photos/filevault-dan-bitlocker.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "kunciEnkripsiDisk": {
    photo: { src: assetUrl(photo1), credit: "www.trentonsystems.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KUNCI ENKRIPSI DISK",
    note: "Kunci kriptografis turunan kata sandi yang membuka seluruh penyimpanan terenkripsi perangkat pemiliknya.",
    ready: true,
  },
  "chipPenyimpananTerenkripsi": {
    photo: { src: assetUrl(photo2), credit: "stonefly.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · CHIP PENYIMPANAN TERENKRIPSI",
    note: "Media penyimpanan yang seluruh isinya tercampur ciphertext tanpa kata sandi pemilik perangkatnya.",
    ready: true,
  },
  "laptopDanPonselPengguna": {
    photo: { src: assetUrl(photo3), credit: "www.newsoftwares.net", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · LAPTOP DAN PONSEL PENGGUNA",
    note: "Perangkat harian yang seluruh penyimpanannya terkunci di balik kata sandi masuk pemiliknya.",
    ready: true,
  },
  "filevaultDanBitlocker": {
    photo: { src: assetUrl(photo4), credit: "eclecticlight.co", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · FILEVAULT DAN BITLOCKER",
    note: "Dua implementasi enkripsi disk penuh bawaan macOS dan Windows untuk perangkat penggunanya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "kunciEnkripsiDisk",
  "bab-1": "chipPenyimpananTerenkripsi",
  "bab-2": "laptopDanPonselPengguna",
  "bab-3": "filevaultDanBitlocker",
  "bab-4": "kunciEnkripsiDisk",
  "vonis": "chipPenyimpananTerenkripsi",
  "sesudahnya": "laptopDanPonselPengguna"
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
