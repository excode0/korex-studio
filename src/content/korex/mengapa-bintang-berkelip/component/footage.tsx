import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/atmosfer-bumi-bergolak.jpg";
import photo2 from "../assets/photos/bintang-jauh.jpg";
import photo3 from "../assets/photos/langit-malam-dari-bumi.jpg";
import photo4 from "../assets/photos/pengamatan-planet-vs-bintang.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "atmosferBumiBergolak": {
    photo: { src: assetUrl(photo1), credit: "www.wordgenius.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · ATMOSFER BUMI BERGOLAK",
    note: "Lapisan udara dengan kantong panas-dingin yang membelokkan cahaya bintang yang tiba.",
    ready: true,
  },
  "bintangJauh": {
    photo: { src: assetUrl(photo2), credit: "ca.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · BINTANG JAUH",
    note: "Sumber cahaya titik yang berkasnya hampir sejajar sehingga mudah dibelokkan udara.",
    ready: true,
  },
  "langitMalamDariBumi": {
    photo: { src: assetUrl(photo3), credit: "wallpaperscraft.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · LANGIT MALAM DARI BUMI",
    note: "Pengamatan yang menjadi tempat kita menyaksikan kelip bintang tiap malam cerah.",
    ready: true,
  },
  "pengamatanPlanetVsBintang": {
    photo: { src: assetUrl(photo4), credit: "elements.envato.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PENGAMATAN PLANET VS BINTANG",
    note: "Perbandingan visual planet yang stabil dan bintang yang berkelip berdampingan.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "atmosferBumiBergolak",
  "bab-1": "bintangJauh",
  "bab-2": "langitMalamDariBumi",
  "bab-3": "pengamatanPlanetVsBintang",
  "bab-4": "atmosferBumiBergolak",
  "vonis": "bintangJauh",
  "sesudahnya": "langitMalamDariBumi"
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
