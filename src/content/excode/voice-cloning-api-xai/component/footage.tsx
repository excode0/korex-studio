import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/voice-cloning-api-xai.png";
import photo2 from "../assets/photos/direktori-peluncuran-doomers.jpg";
import photo3 from "../assets/photos/platform-x-dan-api-suara.jpg";
import photo4 from "../assets/photos/204-juta-tayangan-peluncuran.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "voiceCloningApiXai": {
    photo: { src: assetUrl(photo1), credit: "www.maginative.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · VOICE CLONING API (XAI)",
    note: "API klon suara xAI yang peluncurannya tercatat 204 juta tayangan pada direktori 2026.",
    ready: true,
  },
  "direktoriPeluncuranDoomers": {
    photo: { src: assetUrl(photo2), credit: "ch.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · DIREKTORI PELUNCURAN DOOMERS",
    note: "Sumber peringkat tayangan peluncuran AI di X sepanjang 2026.",
    ready: true,
  },
  "platformXDanApiSuara": {
    photo: { src: assetUrl(photo3), credit: "www.gbnews.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PLATFORM X DAN API SUARA",
    note: "Panggung peluncuran dan akses produk kloning suara tersebut.",
    ready: true,
  },
  "204JutaTayanganPeluncuran": {
    photo: { src: assetUrl(photo4), credit: "tradepoint.io", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · 204 JUTA TAYANGAN PELUNCURAN",
    note: "Angka tayangan posting peluncuran Voice Cloning API pada direktori Doomers AI.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "voiceCloningApiXai",
  "bab-1": "direktoriPeluncuranDoomers",
  "bab-2": "platformXDanApiSuara",
  "bab-3": "204JutaTayanganPeluncuran",
  "bab-4": "voiceCloningApiXai",
  "vonis": "direktoriPeluncuranDoomers",
  "sesudahnya": "platformXDanApiSuara"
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
