import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/drum-mesin-cuci-berlubang.jpg";
import photo2 from "../assets/photos/gaya-sentrifugal-peras.jpg";
import photo3 from "../assets/photos/ruang-cuci-rumah.jpg";
import photo4 from "../assets/photos/siklus-spin-pengering.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "drumMesinCuciBerlubang": {
    photo: { src: assetUrl(photo1), credit: "storables.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · DRUM MESIN CUCI BERLUBANG",
    note: "Tabung dalam berlubang yang berputar menggosok dan memeras pakaian dalam air sabun siklusnya.",
    ready: true,
  },
  "gayaSentrifugalPeras": {
    photo: { src: assetUrl(photo2), credit: "www.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · GAYA SENTRIFUGAL PERAS",
    note: "Gaya putaran ribuan RPM yang melempar air keluar lubang drum saat pemerasan pakaian.",
    ready: true,
  },
  "ruangCuciRumah": {
    photo: { src: assetUrl(photo3), credit: "tr.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · RUANG CUCI RUMAH",
    note: "Tempat mesin cuci bekerja dengan air, deterjen, dan putaran drumnya setiap minggu.",
    ready: true,
  },
  "siklusSpinPengering": {
    photo: { src: assetUrl(photo4), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · SIKLUS SPIN PENGERING",
    note: "Putaran cepat akhir siklus yang memeras sebagian besar air dari pakaian sebelum dikeringkan.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "drumMesinCuciBerlubang",
  "bab-1": "gayaSentrifugalPeras",
  "bab-2": "ruangCuciRumah",
  "bab-3": "siklusSpinPengering",
  "bab-4": "drumMesinCuciBerlubang",
  "vonis": "gayaSentrifugalPeras",
  "sesudahnya": "ruangCuciRumah"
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
