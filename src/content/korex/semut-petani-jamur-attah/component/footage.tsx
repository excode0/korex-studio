import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/semut-atta-pemotong-daun.jpg";
import photo2 from "../assets/photos/jamur-kebun-koloni.jpg";
import photo3 from "../assets/photos/hutan-amerika-latin.jpg";
import photo4 from "../assets/photos/kebun-jamur-bawah-tanah.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "semutAttaPemotongDaun": {
    photo: { src: assetUrl(photo1), credit: "commons.wikimedia.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SEMUT ATTA PEMOTONG DAUN",
    note: "Semut Amerika Latin yang memanen daun sebagai pupuk kebun jamur dalam koloninya.",
    ready: true,
  },
  "jamurKebunKoloni": {
    photo: { src: assetUrl(photo2), credit: "www.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · JAMUR KEBUN KOLONI",
    note: "Jamur yang ditanam semut dari pulp daun dan dimakan sebagai makanan utama koloni.",
    ready: true,
  },
  "hutanAmerikaLatin": {
    photo: { src: assetUrl(photo3), credit: "phys.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · HUTAN AMERIKA LATIN",
    note: "Habitat tempat jalur-jalur semut pemotong daun membelah lantai hutan setiap hari.",
    ready: true,
  },
  "kebunJamurBawahTanah": {
    photo: { src: assetUrl(photo4), credit: "commons.wikimedia.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · KEBUN JAMUR BAWAH TANAH",
    note: "Ruang-ruang sarang berisi kebun jamur yang dirawat pekerja dari pulp daun segar.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "semutAttaPemotongDaun",
  "bab-1": "jamurKebunKoloni",
  "bab-2": "hutanAmerikaLatin",
  "bab-3": "kebunJamurBawahTanah",
  "bab-4": "semutAttaPemotongDaun",
  "vonis": "jamurKebunKoloni",
  "sesudahnya": "hutanAmerikaLatin"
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
