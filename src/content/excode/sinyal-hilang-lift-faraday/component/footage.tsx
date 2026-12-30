import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/kabin-lift-baja.jpg";
import photo2 from "../assets/photos/sinyal-ponsel-terhalang.jpg";
import photo3 from "../assets/photos/gedung-tinggi-perkotaan.jpg";
import photo4 from "../assets/photos/eksperimen-sangkar-faraday.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "kabinLiftBaja": {
    photo: { src: assetUrl(photo1), credit: "www.wired.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KABIN LIFT BAJA",
    note: "Ruang logam tertutup lift yang berperilaku sebagai sangkar Faraday parsial terhadap gelombang radio luar.",
    ready: true,
  },
  "sinyalPonselTerhalang": {
    photo: { src: assetUrl(photo2), credit: "shopozz.ru", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SINYAL PONSEL TERHALANG",
    note: "Gelombang radio dan seluler yang dipantulkan dinding baja kabin sehingga bars sinyal hilang di lift.",
    ready: true,
  },
  "gedungTinggiPerkotaan": {
    photo: { src: assetUrl(photo3), credit: "www.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · GEDUNG TINGGI PERKOTAAN",
    note: "Bangunan bertingkat tempat lift membawa penumpang melintasi sangkar-sangkar Faraday vertikalnya.",
    ready: true,
  },
  "eksperimenSangkarFaraday": {
    photo: { src: assetUrl(photo4), credit: "www.livescience.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · EKSPERIMEN SANGKAR FARADAY",
    note: "Demonstrasi klasik medan listrik berhimpit nol di dalam wadah konduktif tertutup oleh Michael Faraday.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "kabinLiftBaja",
  "bab-1": "sinyalPonselTerhalang",
  "bab-2": "gedungTinggiPerkotaan",
  "bab-3": "eksperimenSangkarFaraday",
  "bab-4": "kabinLiftBaja",
  "vonis": "sinyalPonselTerhalang",
  "sesudahnya": "gedungTinggiPerkotaan"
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
