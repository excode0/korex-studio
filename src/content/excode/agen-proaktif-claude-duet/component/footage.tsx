import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/claude-duet.webp";
import photo2 from "../assets/photos/claude-opus-5-5.jpg";
import photo3 from "../assets/photos/email-dan-kalender-terhubung.jpg";
import photo4 from "../assets/photos/konfirmasi-sepertiga-lebih-jarang.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "claudeDuet": {
    photo: { src: assetUrl(photo1), credit: "postium.ru", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · CLAUDE DUET",
    note: "Agen proaktif Anthropic yang dirilis umum 10 Desember 2026 di 150 negara.",
    ready: true,
  },
  "claudeOpus55": {
    photo: { src: assetUrl(photo2), credit: "mobidevices.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · CLAUDE OPUS 5.5",
    note: "Model dasar yang menjalankan agen proaktif Duet dengan komputer awan sendiri.",
    ready: true,
  },
  "emailDanKalenderTerhubung": {
    photo: { src: assetUrl(photo3), credit: "lasvegasnews.co", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · EMAIL DAN KALENDER TERHUBUNG",
    note: "Sumber data yang dipantau Duet untuk ringkasan pagi penggunanya.",
    ready: true,
  },
  "konfirmasiSepertigaLebihJarang": {
    photo: { src: assetUrl(photo4), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · KONFIRMASI SEPERTIGA LEBIH JARANG",
    note: "Laporan penurunan frekuensi permintaan konfirmasi dibanding versi pratinjau Duet.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "claudeDuet",
  "bab-1": "claudeOpus55",
  "bab-2": "emailDanKalenderTerhubung",
  "bab-3": "konfirmasiSepertigaLebihJarang",
  "bab-4": "claudeDuet",
  "vonis": "claudeOpus55",
  "sesudahnya": "emailDanKalenderTerhubung"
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
