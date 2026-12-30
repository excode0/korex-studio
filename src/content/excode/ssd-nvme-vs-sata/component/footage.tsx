import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/antrian-nvme-pcie-paralel.webp";
import photo2 from "../assets/photos/antarmuka-sata-lama.jpg";
import photo3 from "../assets/photos/komputer-desktop-laptop-modern.jpg";
import photo4 from "../assets/photos/jalur-pcie-ssd-nvme.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "antrianNvmePcieParalel": {
    photo: { src: assetUrl(photo1), credit: "www.pcworld.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · ANTRIAN NVME PCIE PARALEL",
    note: "Jalur PCIe berantrian ribuan perintah paralel SSD NVMe yang mengakses kilatnya jauh melampaui batas antarmuka SATA kuno penggunanya.",
    ready: true,
  },
  "antarmukaSataLama": {
    photo: { src: assetUrl(photo2), credit: "ozon.kz", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · ANTARMUKA SATA LAMA",
    note: "Standar cakram keras magnetik warisan yang membatasi SSD SATA pada satu antrian perintah dan kecepatan maksimumnya.",
    ready: true,
  },
  "komputerDesktopLaptopModern": {
    photo: { src: assetUrl(photo3), credit: "au.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · KOMPUTER DESKTOP LAPTOP MODERN",
    note: "Perangkat yang SSD NVMe PCIe-nya memuat sistem operasi dan aplikasi dalam hitungan detik penggunanya setiap hari.",
    ready: true,
  },
  "jalurPcieSsdNvme": {
    photo: { src: assetUrl(photo4), credit: "sabrent.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · JALUR PCIE SSD NVME",
    note: "Lintasan bus serial komputer berkecepatan tinggi yang menjadi jalan raya data SSD NVMe ke prosesor penggunanya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "antrianNvmePcieParalel",
  "bab-1": "antarmukaSataLama",
  "bab-2": "komputerDesktopLaptopModern",
  "bab-3": "jalurPcieSsdNvme",
  "bab-4": "antrianNvmePcieParalel",
  "vonis": "antarmukaSataLama",
  "sesudahnya": "komputerDesktopLaptopModern"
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
