import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/sidik-lidah-tongue-print.jpg";
import photo2 from "../assets/photos/pemindaian-lidah-3d.jpg";
import photo3 from "../assets/photos/dalam-rongga-mulut.jpg";
import photo4 from "../assets/photos/studi-pemindaian-lidah.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "sidikLidahTonguePrint": {
    photo: { src: assetUrl(photo1), credit: "id.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SIDIK LIDAH (TONGUE PRINT)",
    note: "Pola permukaan lidah manusia yang unik untuk setiap individu.",
    ready: true,
  },
  "pemindaianLidah3d": {
    photo: { src: assetUrl(photo2), credit: "ru.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PEMINDAIAN LIDAH 3D",
    note: "Teknologi pencitraan yang merekam tekstur lidah untuk perbandingan pola.",
    ready: true,
  },
  "dalamRonggaMulut": {
    photo: { src: assetUrl(photo3), credit: "www.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · DALAM RONGGA MULUT",
    note: "Lidah yang relatif terlindungi dan sulit diubah polanya.",
    ready: true,
  },
  "studiPemindaianLidah": {
    photo: { src: assetUrl(photo4), credit: "www.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · STUDI PEMINDAIAN LIDAH",
    note: "Penelitian pola lidah tiga dimensi yang menunjukkan keunikan antar-individu.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "sidikLidahTonguePrint",
  "bab-1": "pemindaianLidah3d",
  "bab-2": "dalamRonggaMulut",
  "bab-3": "studiPemindaianLidah",
  "bab-4": "sidikLidahTonguePrint",
  "vonis": "pemindaianLidah3d",
  "sesudahnya": "dalamRonggaMulut"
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
