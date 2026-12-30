import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/echolokasi-kelelawar.jpg";
import photo2 from "../assets/photos/kelelawar-pemakan-serangga.jpg";
import photo3 from "../assets/photos/langit-malam-dan-gua.jpg";
import photo4 from "../assets/photos/rentang-ultrasonik-panggilan.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "echolokasiKelelawar": {
    photo: { src: assetUrl(photo1), credit: "link.sciencelearn.org.nz", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · ECHOLOKASI KELELAWAR",
    note: "Navigasi suara ultrasonik yang memetakan lingkungan dari gema panggilan.",
    ready: true,
  },
  "kelelawarPemakanSerangga": {
    photo: { src: assetUrl(photo2), credit: "www.virginiabatpros.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KELELAWAR PEMAKAN SERANGGA",
    note: "Pemburu malam yang mengandalkan echolocation untuk menangkap mangsa terbang.",
    ready: true,
  },
  "langitMalamDanGua": {
    photo: { src: assetUrl(photo3), credit: "www.skedaddlewildlife.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · LANGIT MALAM DAN GUA",
    note: "Habitat kelelawar yang dijelajahi dengan suara, bukan cahaya.",
    ready: true,
  },
  "rentangUltrasonikPanggilan": {
    photo: { src: assetUrl(photo4), credit: "www.nps.gov", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · RENTANG ULTRASONIK PANGGILAN",
    note: "Frekuensi 20–100 kHz yang dipakai kelelawar untuk echolocation di kegelapan.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "echolokasiKelelawar",
  "bab-1": "kelelawarPemakanSerangga",
  "bab-2": "langitMalamDanGua",
  "bab-3": "rentangUltrasonikPanggilan",
  "bab-4": "echolokasiKelelawar",
  "vonis": "kelelawarPemakanSerangga",
  "sesudahnya": "langitMalamDanGua"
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
