import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/perangkap-lalat-venus-dionaea.jpg";
import photo2 from "../assets/photos/rambut-pemicu-perangkap.jpg";
import photo3 from "../assets/photos/rawa-pinus-carolina-utara.jpg";
import photo4 from "../assets/photos/mekanisme-jepretan-flytrap.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "perangkapLalatVenusDionaea": {
    photo: { src: assetUrl(photo1), credit: "www.epicgardening.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PERANGKAP LALAT VENUS DIONAEA",
    note: "Tumbuhan karnivora rawa Carolina dengan daun perangkap dua belah bergigi dan rambut pemicu yang menjepret menutup mangsanya.",
    ready: true,
  },
  "rambutPemicuPerangkap": {
    photo: { src: assetUrl(photo2), credit: "www.mdpi.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · RAMBUT PEMICU PERANGKAP",
    note: "Enam rambut sensitif di permukaan dalam daun perangkap yang dua sentuhannya memicu jepretan penutup perangkapnya.",
    ready: true,
  },
  "rawaPinusCarolinaUtara": {
    photo: { src: assetUrl(photo3), credit: "www.touristsecrets.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · RAWA PINUS CAROLINA UTARA",
    note: "Habitat tanah miskin nutrisi rawa Carolina tempat Venus flytrap liar tumbuh menangkap serangganya untuk nitrogen.",
    ready: true,
  },
  "mekanismeJepretanFlytrap": {
    photo: { src: assetUrl(photo4), credit: "scitechdaily.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · MEKANISME JEPRETAN FLYTRAP",
    note: "Pengukuran laboratorium atas kecepatan penutupan perangkap dan pemicu rambut sentuhnya pada Dionaea muscipula.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "perangkapLalatVenusDionaea",
  "bab-1": "rambutPemicuPerangkap",
  "bab-2": "rawaPinusCarolinaUtara",
  "bab-3": "mekanismeJepretanFlytrap",
  "bab-4": "perangkapLalatVenusDionaea",
  "vonis": "rambutPemicuPerangkap",
  "sesudahnya": "rawaPinusCarolinaUtara"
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
