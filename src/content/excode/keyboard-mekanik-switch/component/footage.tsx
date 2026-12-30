import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/switch-mekanik-individual.jpg";
import photo2 from "../assets/photos/kontak-logam-switch.jpg";
import photo3 from "../assets/photos/meja-kerja-penerjemah-dan-penulis.jpg";
import photo4 from "../assets/photos/konstruksi-switch-mx.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "switchMekanikIndividual": {
    photo: { src: assetUrl(photo1), credit: "www.pcgamer.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SWITCH MEKANIK INDIVIDUAL",
    note: "Sakelar lengkap di bawah setiap keycap yang menekan pegas dan kontak logam pada setiap ketukan penggunanya.",
    ready: true,
  },
  "kontakLogamSwitch": {
    photo: { src: assetUrl(photo2), credit: "www.janetecelectric.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KONTAK LOGAM SWITCH",
    note: "Sepasang kontak emas tipis di dalam switch yang menutup mengirimkan sinyal ketukan konsisten.",
    ready: true,
  },
  "mejaKerjaPenerjemahDanPenulis": {
    photo: { src: assetUrl(photo3), credit: "www.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · MEJA KERJA PENERJEMAH DAN PENULIS",
    note: "Lokasi keyboard mekanik menemani ketikan panjang harian ribuan penulis dan programmer di seluruh dunia.",
    ready: true,
  },
  "konstruksiSwitchMx": {
    photo: { src: assetUrl(photo4), credit: "learn.sparkfun.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · KONSTRUKSI SWITCH MX",
    note: "Anatomi stem, pegas, dan kontak standar yang menjadi dasar hampir semua switch mekanik modern.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "switchMekanikIndividual",
  "bab-1": "kontakLogamSwitch",
  "bab-2": "mejaKerjaPenerjemahDanPenulis",
  "bab-3": "konstruksiSwitchMx",
  "bab-4": "switchMekanikIndividual",
  "vonis": "kontakLogamSwitch",
  "sesudahnya": "mejaKerjaPenerjemahDanPenulis"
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
