import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/katak-kaca-transparan.jpg";
import photo2 from "../assets/photos/kamuflase-daun-katak-kaca.jpg";
import photo3 from "../assets/photos/hutan-hujan-sungai-amerika-tengah-selatan.jpg";
import photo4 from "../assets/photos/transparansi-katak-kaca.webp";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "katakKacaTransparan": {
    photo: { src: assetUrl(photo1), credit: "ru.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KATAK KACA TRANSPARAN",
    note: "Katak kecil Centrolenidae Amerika berkulit perut transparan tembus pandang memperlihatkan organ dalamnya yang terlihat dari luar.",
    ready: true,
  },
  "kamuflaseDaunKatakKaca": {
    photo: { src: assetUrl(photo2), credit: "www.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KAMUFLASE DAUN KATAK KACA",
    note: "Transparansi perut katak kaca yang membaurkan siluet tubuhnya dengan cahaya daun tempatnya tidur siang hari di hutan.",
    ready: true,
  },
  "hutanHujanSungaiAmerikaTengahSelatan": {
    photo: { src: assetUrl(photo3), credit: "www.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · HUTAN HUJAN SUNGAI AMERIKA TENGAH SELATAN",
    note: "Aliran hutan tempat katak kaca tidur terbalik di bawah daun siang hari dan aktif malam hari di sungai kecilnya.",
    ready: true,
  },
  "transparansiKatakKaca": {
    photo: { src: assetUrl(photo4), credit: "www.cleanpng.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · TRANSPARANSI KATAK KACA",
    note: "Dokumentasi herpetologi atas kulit transparan dan organ terlihat katak kaca Centrolenidae tropis Amerika-nya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "katakKacaTransparan",
  "bab-1": "kamuflaseDaunKatakKaca",
  "bab-2": "hutanHujanSungaiAmerikaTengahSelatan",
  "bab-3": "transparansiKatakKaca",
  "bab-4": "katakKacaTransparan",
  "vonis": "kamuflaseDaunKatakKaca",
  "sesudahnya": "hutanHujanSungaiAmerikaTengahSelatan"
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
  return <KOFootagePlate {...rest} slug={c.slug} chapterId={chapterId ?? chapter.id} photo={pick.photo} label={pick.label} note={pick.note}
      placeholder={pick.ready === false}
      filename={`src/content/korex/${c.slug}/assets/${chapterId ?? chapter.id}.mp4`} />;
}
