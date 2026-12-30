import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/tsutomu-miyazaki.jpg";
import photo2 from "../assets/photos/korban-anak-tokyo-saitama.jpg";
import photo3 from "../assets/photos/tokyo-dan-saitama-jepang.jpg";
import photo4 from "../assets/photos/vonis-mati-1997.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "tsutomuMiyazaki": {
    photo: { src: assetUrl(photo1), credit: "www.thescarechamber.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · TSUTOMU MIYAZAKI",
    note: "Terpidana mati empat pembunuhan anak Tokyo yang dieksekusi pada 2008.",
    ready: true,
  },
  "korbanAnakTokyoSaitama": {
    photo: { src: assetUrl(photo2), credit: "pedemacarrao.wordpress.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KORBAN ANAK TOKYO-SAITAMA",
    note: "Empat anak perempuan berusia empat hingga tujuh tahun yang dibunuh Miyazaki 1988–89.",
    ready: true,
  },
  "tokyoDanSaitamaJepang": {
    photo: { src: assetUrl(photo3), credit: "ru.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · TOKYO DAN SAITAMA, JEPANG",
    note: "Wilayah tempat Miyazaki menculik dan membunuh empat korban anaknya pada 1988–89.",
    ready: true,
  },
  "vonisMati1997": {
    photo: { src: assetUrl(photo4), credit: "www.thefamouspeople.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · VONIS MATI 1997",
    note: "Putusan pengadilan Tokyo atas empat dakwaan pembunuhan Miyazaki.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "tsutomuMiyazaki",
  "bab-1": "korbanAnakTokyoSaitama",
  "bab-2": "tokyoDanSaitamaJepang",
  "bab-3": "vonisMati1997",
  "bab-4": "tsutomuMiyazaki",
  "vonis": "korbanAnakTokyoSaitama",
  "sesudahnya": "tokyoDanSaitamaJepang"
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
  return <TNFootagePlate {...rest} slug={c.slug} chapterId={chapterId ?? chapter.id} photo={pick.photo} label={pick.label} note={pick.note}
      filename={`src/content/timenull/${c.slug}/assets/${chapterId ?? chapter.id}.mp4`} />;
}
