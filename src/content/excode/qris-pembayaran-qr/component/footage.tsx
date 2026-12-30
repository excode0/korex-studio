import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/kode-qris-merchant.jpg";
import photo2 from "../assets/photos/bank-indonesia-qris.jpg";
import photo3 from "../assets/photos/warung-dan-toko-indonesia.jpg";
import photo4 from "../assets/photos/peluncuran-qris-2019.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "kodeQrisMerchant": {
    photo: { src: assetUrl(photo1), credit: "", license: "", position: "center 18%" },
    label: "TOKOH · KODE QRIS MERCHANT",
    note: "Satu stiker kode QR standar nasional yang dapat dipindai semua aplikasi pembayaran pengguna Indonesia.",
    ready: true,
  },
  "bankIndonesiaQris": {
    photo: { src: assetUrl(photo2), credit: "", license: "", position: "center 18%" },
    label: "TOKOH · BANK INDONESIA QRIS",
    note: "Standar pembayaran QR nasional yang diluncurkan Bank Indonesia pada Agustus 2019 secara resmi.",
    ready: true,
  },
  "warungDanTokoIndonesia": {
    photo: { src: assetUrl(photo3), credit: "", license: "", position: "center 50%" },
    label: "ARSIP · WARUNG DAN TOKO INDONESIA",
    note: "Tempat stiker tunggal QRIS kini menggantikan puluhan stiker kode dompet berbeda di meja kasirnya.",
    ready: true,
  },
  "peluncuranQris2019": {
    photo: { src: assetUrl(photo4), credit: "www.harmony.co.id", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PELUNCURAN QRIS 2019",
    note: "Peresmian standar QR pembayaran nasional oleh Bank Indonesia pada 17 Agustus 2019.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "kodeQrisMerchant",
  "bab-1": "bankIndonesiaQris",
  "bab-2": "warungDanTokoIndonesia",
  "bab-3": "peluncuranQris2019",
  "bab-4": "kodeQrisMerchant",
  "vonis": "bankIndonesiaQris",
  "sesudahnya": "warungDanTokoIndonesia"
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
