import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/esim-tertanam.png";
import photo2 from "../assets/photos/sim-fisik-plastik.jpg";
import photo3 from "../assets/photos/ponsel-flagship-modern.jpg";
import photo4 from "../assets/photos/kode-qr-provisioning-esim.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "esimTertanam": {
    photo: { src: assetUrl(photo1), credit: "spb.beeline.ru", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · ESIM TERTANAM",
    note: "Chip SIM permanen di dalam ponsel yang profil operatornya dapat diubah jarak jauh.",
    ready: true,
  },
  "simFisikPlastik": {
    photo: { src: assetUrl(photo2), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SIM FISIK PLASTIK",
    note: "Kartu kecil dapat dilepas yang identitas pelanggannya tertukar antarperangkat secara fisik.",
    ready: true,
  },
  "ponselFlagshipModern": {
    photo: { src: assetUrl(photo3), credit: "kazandigital.ru", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PONSEL FLAGSHIP MODERN",
    note: "Perangkat yang kini banyak hanya mendukung eSIM dual tanpa slot kartu fisik sama sekali.",
    ready: true,
  },
  "kodeQrProvisioningEsim": {
    photo: { src: assetUrl(photo4), credit: "community.home-assistant.io", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · KODE QR PROVISIONING ESIM",
    note: "Kode aktivasi yang dipindai pengguna untuk mengunduh profil operator ke eSIM tertanamnya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "esimTertanam",
  "bab-1": "simFisikPlastik",
  "bab-2": "ponselFlagshipModern",
  "bab-3": "kodeQrProvisioningEsim",
  "bab-4": "esimTertanam",
  "vonis": "simFisikPlastik",
  "sesudahnya": "ponselFlagshipModern"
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
