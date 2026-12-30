import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/lebah-penari-waggle.jpg";
import photo2 from "../assets/photos/karl-von-frisch.png";
import photo3 from "../assets/photos/lantai-sarang-lebah.jpg";
import photo4 from "../assets/photos/kode-sudut-dan-durasi-waggle.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "lebahPenariWaggle": {
    photo: { src: assetUrl(photo1), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · LEBAH PENARI WAGGLE",
    note: "Lebah pekerja pulang yang menarikan peta bunga dalam pola angka delapan di lantai sarang.",
    ready: true,
  },
  "karlVonFrisch": {
    photo: { src: assetUrl(photo2), credit: "www.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KARL VON FRISCH",
    note: "Etolog Austria yang memecahkan kode tarian lebah dan meraih Nobel 1973 atasnya.",
    ready: true,
  },
  "lantaiSarangLebah": {
    photo: { src: assetUrl(photo3), credit: "www.amnh.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · LANTAI SARANG LEBAH",
    note: "Panggung tegak tempat tarian waggle dibacakan lebah-lebah penjelajah lainnya.",
    ready: true,
  },
  "kodeSudutDanDurasiWaggle": {
    photo: { src: assetUrl(photo4), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · KODE SUDUT DAN DURASI WAGGLE",
    note: "Pemetaan sudut segmen lurus dan lama goyangan menjadi arah dan jarak bunga oleh von Frisch.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "lebahPenariWaggle",
  "bab-1": "karlVonFrisch",
  "bab-2": "lantaiSarangLebah",
  "bab-3": "kodeSudutDanDurasiWaggle",
  "bab-4": "lebahPenariWaggle",
  "vonis": "karlVonFrisch",
  "sesudahnya": "lantaiSarangLebah"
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
