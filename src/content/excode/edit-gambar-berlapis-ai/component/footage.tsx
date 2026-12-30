import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/nano-banana-3.jpg";
import photo2 from "../assets/photos/lapisan-gambar.webp";
import photo3 from "../assets/photos/editor-gambar-ai-cloud.png";
import photo4 from "../assets/photos/ekspor-svg-berlapis.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "nanoBanana3": {
    photo: { src: assetUrl(photo1), credit: "medium.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · NANO BANANA 3",
    note: "Model gambar Google Desember 2026 yang menyunting per objek dan per lapisan.",
    ready: true,
  },
  "lapisanGambar": {
    photo: { src: assetUrl(photo2), credit: "www.geeky-gadgets.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · LAPISAN GAMBAR",
    note: "Pemisahan latar, grafis, objek, dan teks dari satu gambar datar.",
    ready: true,
  },
  "editorGambarAiCloud": {
    photo: { src: assetUrl(photo3), credit: "habr.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · EDITOR GAMBAR AI CLOUD",
    note: "Ruang kerja tempat gambar dipecah menjadi lapisan yang disunting terpisah.",
    ready: true,
  },
  "eksporSvgBerlapis": {
    photo: { src: assetUrl(photo4), credit: "devby.io", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · EKSPOR SVG BERLAPIS",
    note: "Keluaran vektor berlapis yang teksnya tetap dapat disunting langsung.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "nanoBanana3",
  "bab-1": "lapisanGambar",
  "bab-2": "editorGambarAiCloud",
  "bab-3": "eksporSvgBerlapis",
  "bab-4": "nanoBanana3",
  "vonis": "lapisanGambar",
  "sesudahnya": "editorGambarAiCloud"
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
