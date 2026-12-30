import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/solenoide-kunci-pintar.jpg";
import photo2 from "../assets/photos/baut-pintu-elektronik.jpg";
import photo3 from "../assets/photos/pintu-rumah-modern.jpg";
import photo4 from "../assets/photos/verifikasi-sidik-pengguna.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "solenoideKunciPintar": {
    photo: { src: assetUrl(photo1), credit: "us.aqara.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SOLENOIDE KUNCI PINTAR",
    note: "Aktuator elektromagnetik kecil yang menarik baut pintu secara elektrik setelah pengguna terverifikasi sidik jarinya.",
    ready: true,
  },
  "bautPintuElektronik": {
    photo: { src: assetUrl(photo2), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · BAUT PINTU ELEKTRONIK",
    note: "Batang pengunci pintu yang ditarik solenoida masuk ke dalam bodi kunci saat akses sah terverifikasi.",
    ready: true,
  },
  "pintuRumahModern": {
    photo: { src: assetUrl(photo3), credit: "grandgoldman.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PINTU RUMAH MODERN",
    note: "Pintu hunian yang bautnya dibuka solenoida setelah sidik jari pemiliknya terverifikasi sistem kuncinya.",
    ready: true,
  },
  "verifikasiSidikPengguna": {
    photo: { src: assetUrl(photo4), credit: "www.tech-wonders.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · VERIFIKASI SIDIK PENGGUNA",
    note: "Pemeriksaan biometrik atau PIN yang menjadi izin solenoida kunci pintar menarik baut pintunya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "solenoideKunciPintar",
  "bab-1": "bautPintuElektronik",
  "bab-2": "pintuRumahModern",
  "bab-3": "verifikasiSidikPengguna",
  "bab-4": "solenoideKunciPintar",
  "vonis": "bautPintuElektronik",
  "sesudahnya": "pintuRumahModern"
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
