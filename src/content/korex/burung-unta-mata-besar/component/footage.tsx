import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/mata-burung-unta.jpg";
import photo2 from "../assets/photos/otak-unta-mungil.jpg";
import photo3 from "../assets/photos/sabana-afrika-terbuka.jpg";
import photo4 from "../assets/photos/pengukuran-anatomi-unta.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "mataBurungUnta": {
    photo: { src: assetUrl(photo1), credit: "www.desertanimals.net", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · MATA BURUNG UNTA",
    note: "Mata hingga lima sentimeter terbesar hewan darat yang dipakai mengawasi predator sabana jauh.",
    ready: true,
  },
  "otakUntaMungil": {
    photo: { src: assetUrl(photo2), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · OTAK UNTA MUNGIL",
    note: "Otak unta dewasa yang ukurannya sering lebih kecil daripada bola matanya sendiri yang raksasa.",
    ready: true,
  },
  "sabanaAfrikaTerbuka": {
    photo: { src: assetUrl(photo3), credit: "www.bigstockphoto.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · SABANA AFRIKA TERBUKA",
    note: "Habitat datar tanpa pohon tempat mata raksasa unta mendeteksi predator dari kejauhan.",
    ready: true,
  },
  "pengukuranAnatomiUnta": {
    photo: { src: assetUrl(photo4), credit: "pmc.ncbi.nlm.nih.gov", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PENGUKURAN ANATOMI UNTA",
    note: "Data anatomi yang menetapkan diameter mata unta sebagai yang terbesar hewan darat hidup.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "mataBurungUnta",
  "bab-1": "otakUntaMungil",
  "bab-2": "sabanaAfrikaTerbuka",
  "bab-3": "pengukuranAnatomiUnta",
  "bab-4": "mataBurungUnta",
  "vonis": "otakUntaMungil",
  "sesudahnya": "sabanaAfrikaTerbuka"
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
