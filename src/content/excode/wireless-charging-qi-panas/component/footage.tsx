import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/kumparan-penerima-qi.jpg";
import photo2 from "../assets/photos/medan-magnet-bantalan.png";
import photo3 from "../assets/photos/meja-tidur-pengguna-ponsel.jpg";
import photo4 from "../assets/photos/standar-qi-wireless-power-consortium.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "kumparanPenerimaQi": {
    photo: { src: assetUrl(photo1), credit: "myhypergear.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KUMPARAN PENERIMA QI",
    note: "Kumparan tembaga penerima ponsel yang menginduksi arus dari medan magnet bantalan pengisi nirkabel di bawahnya.",
    ready: true,
  },
  "medanMagnetBantalan": {
    photo: { src: assetUrl(photo2), credit: "www.geeksforgeeks.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · MEDAN MAGNET BANTALAN",
    note: "Medan bolak balik yang dihasilkan kumparan pemancar bantalan pengisi nirkabel ke penerima ponsel di atasnya.",
    ready: true,
  },
  "mejaTidurPenggunaPonsel": {
    photo: { src: assetUrl(photo3), credit: "www.amazon.ie", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · MEJA TIDUR PENGGUNA PONSEL",
    note: "Tempat bantalan pengisi nirkabel Qi meletakkan ponsel semalaman sambil membayar panas efisiensi rendahnya.",
    ready: true,
  },
  "standarQiWirelessPowerConsortium": {
    photo: { src: assetUrl(photo4), credit: "en.wikipedia.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · STANDAR QI WIRELESS POWER CONSORTIUM",
    note: "Spesifikasi pengisian induktif global yang menyelaraskan kumparan pemancar dan penerima lintas produsen perangkatnya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "kumparanPenerimaQi",
  "bab-1": "medanMagnetBantalan",
  "bab-2": "mejaTidurPenggunaPonsel",
  "bab-3": "standarQiWirelessPowerConsortium",
  "bab-4": "kumparanPenerimaQi",
  "vonis": "medanMagnetBantalan",
  "sesudahnya": "mejaTidurPenggunaPonsel"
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
