import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/kompresor-ac.png";
import photo2 from "../assets/photos/refrigeran-siklus.jpg";
import photo3 from "../assets/photos/ruangan-rumah.jpg";
import photo4 from "../assets/photos/unit-luar-kondensor.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "kompresorAc": {
    photo: { src: assetUrl(photo1), credit: "hunterconair.com.au", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KOMPRESOR AC",
    note: "Pompa jantung siklus yang memampatkan refrigeran menjadi gas panas bertekanan tinggi.",
    ready: true,
  },
  "refrigeranSiklus": {
    photo: { src: assetUrl(photo2), credit: "www.russettsouthwest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · REFRIGERAN SIKLUS",
    note: "Cairan kerja yang bersirkulasi menyerap dan membuang kalor dari dalam ke luar ruangan.",
    ready: true,
  },
  "ruanganRumah": {
    photo: { src: assetUrl(photo3), credit: "ru.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · RUANGAN RUMAH",
    note: "Ruang dalam yang kalornya diserap evaporator dan dipindahkan keluar lewat kondensor.",
    ready: true,
  },
  "unitLuarKondensor": {
    photo: { src: assetUrl(photo4), credit: "www.princetonfuel.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · UNIT LUAR KONDENSOR",
    note: "Bagian AC luar yang membuang kalor ruangan ke udara luar dengan kipasnya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "kompresorAc",
  "bab-1": "refrigeranSiklus",
  "bab-2": "ruanganRumah",
  "bab-3": "unitLuarKondensor",
  "bab-4": "kompresorAc",
  "vonis": "refrigeranSiklus",
  "sesudahnya": "ruanganRumah"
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
