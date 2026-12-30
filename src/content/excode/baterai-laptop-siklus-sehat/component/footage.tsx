import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/siklus-baterai-ekuivalen.jpg";
import photo2 from "../assets/photos/kesehatan-baterai-persen.jpg";
import photo3 from "../assets/photos/laptop-kerja-harian.jpg";
import photo4 from "../assets/photos/sistem-manajemen-baterai-laptop.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "siklusBateraiEkuivalen": {
    photo: { src: assetUrl(photo1), credit: "www.igeeksblog.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SIKLUS BATERAI EKUIVALEN",
    note: "Akumulasi pengosongan penuh setara yang dihitung sistem manajemen baterai laptop pengguna.",
    ready: true,
  },
  "kesehatanBateraiPersen": {
    photo: { src: assetUrl(photo2), credit: "m.apkpure.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KESEHATAN BATERAI PERSEN",
    note: "Estimasi kapasitas tersisa baterai yang ditampilkan sistem operasi berdasar siklus dan tegangannya.",
    ready: true,
  },
  "laptopKerjaHarian": {
    photo: { src: assetUrl(photo3), credit: "reviewsparrow.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · LAPTOP KERJA HARIAN",
    note: "Perangkat yang baterainya menempuh ratusan siklus ekuivalen sepanjang tahun pemakaian penggunanya.",
    ready: true,
  },
  "sistemManajemenBateraiLaptop": {
    photo: { src: assetUrl(photo4), credit: "www.large-battery.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · SISTEM MANAJEMEN BATERAI LAPTOP",
    note: "Sirkuit penghitung siklus dan penjaga tegangan yang melaporkan kesehatan baterai ke sistem operasi penggunanya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "siklusBateraiEkuivalen",
  "bab-1": "kesehatanBateraiPersen",
  "bab-2": "laptopKerjaHarian",
  "bab-3": "sistemManajemenBateraiLaptop",
  "bab-4": "siklusBateraiEkuivalen",
  "vonis": "kesehatanBateraiPersen",
  "sesudahnya": "laptopKerjaHarian"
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
