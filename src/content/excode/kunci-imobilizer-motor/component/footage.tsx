import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/chip-transponder-kunci-imobilizer.jpg";
import photo2 from "../assets/photos/antena-cincin-imobilizer.jpg";
import photo3 from "../assets/photos/sepeda-motor-imobilizer-modern.jpg";
import photo4 from "../assets/photos/kode-identifikasi-transponder.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "chipTransponderKunciImobilizer": {
    photo: { src: assetUrl(photo1), credit: "www.carfeature.de", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · CHIP TRANSPONDER KUNCI IMOBILIZER",
    note: "Chip pasif tanpa baterai di kepala kunci motor yang membalas kode identifikasi uniknya secara radio ketika diinduksi antena cincin ECU-nya.",
    ready: true,
  },
  "antenaCincinImobilizer": {
    photo: { src: assetUrl(photo2), credit: "www.umgenio.com.br", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · ANTENA CINCIN IMOBILIZER",
    note: "Kumparan antena di sekitar silinder kunci motor yang menginduksi daya ke chip transponder dan menerima kode baliknya secara radio ke ECU-nya.",
    ready: true,
  },
  "sepedaMotorImobilizerModern": {
    photo: { src: assetUrl(photo3), credit: "www.totalmotorcycle.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · SEPEDA MOTOR IMOBILIZER MODERN",
    note: "Kendaraan roda dua yang sistem pengapiannya hanya diizinkan hidup ECU-nya setelah kode transponder kunci cocok terverifikasi radio.",
    ready: true,
  },
  "kodeIdentifikasiTransponder": {
    photo: { src: assetUrl(photo4), credit: "www.cnnindonesia.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · KODE IDENTIFIKASI TRANSPONDER",
    note: "Nomor identitas unik chip kunci yang menjadi gerbang izin ECU memberikan perintah pengapian dan injeksi bahan bakar motornya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "chipTransponderKunciImobilizer",
  "bab-1": "antenaCincinImobilizer",
  "bab-2": "sepedaMotorImobilizerModern",
  "bab-3": "kodeIdentifikasiTransponder",
  "bab-4": "chipTransponderKunciImobilizer",
  "vonis": "antenaCincinImobilizer",
  "sesudahnya": "sepedaMotorImobilizerModern"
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
