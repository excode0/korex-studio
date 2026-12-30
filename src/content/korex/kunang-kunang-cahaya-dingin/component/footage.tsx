import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/kunang-kunang-bercahaya.jpg";
import photo2 from "../assets/photos/luciferin-luciferase.png";
import photo3 from "../assets/photos/padang-dan-hutan-malam.webp";
import photo4 from "../assets/photos/efisiensi-bioluminesensi-kunang-kunang.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "kunangKunangBercahaya": {
    photo: { src: assetUrl(photo1), credit: "kids.nationalgeographic.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KUNANG-KUNANG BERCAHAYA",
    note: "Kumbang bercahaya perut yang sinarnya adalah komunikasi kawin antar spesies di malam hari.",
    ready: true,
  },
  "luciferinLuciferase": {
    photo: { src: assetUrl(photo2), credit: "en.wikipedia.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · LUCIFERIN LUCIFERASE",
    note: "Pasangan kimia penghasil cahaya kunang-kunang yang bereaksi hampir tanpa panas terbuang sama sekali.",
    ready: true,
  },
  "padangDanHutanMalam": {
    photo: { src: assetUrl(photo3), credit: "www.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PADANG DAN HUTAN MALAM",
    note: "Habitat senja tempat kunang-kunang berkedip sebagai bahasa kawin antar spesiesnya.",
    ready: true,
  },
  "efisiensiBioluminesensiKunangKunang": {
    photo: { src: assetUrl(photo4), credit: "www.thedailyeco.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · EFISIENSI BIOLUMINESENSI KUNANG-KUNANG",
    note: "Pengukuran foton per energi reaksi luciferin yang menunjukkan efisiensi cahaya nyaris sempurna itu.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "kunangKunangBercahaya",
  "bab-1": "luciferinLuciferase",
  "bab-2": "padangDanHutanMalam",
  "bab-3": "efisiensiBioluminesensiKunangKunang",
  "bab-4": "kunangKunangBercahaya",
  "vonis": "luciferinLuciferase",
  "sesudahnya": "padangDanHutanMalam"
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
