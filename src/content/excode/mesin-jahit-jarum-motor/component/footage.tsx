import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/roda-tangan-mesin-jahit.jpg";
import photo2 from "../assets/photos/kait-sekoci-bawah.png";
import photo3 from "../assets/photos/meja-penjahit-rumah-industri.jpg";
import photo4 from "../assets/photos/mekanisme-engkol-jarum.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "rodaTanganMesinJahit": {
    photo: { src: assetUrl(photo1), credit: "www.nytimes.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · RODA TANGAN MESIN JAHIT",
    note: "Roda penggerak utama mesin jahit yang putarannya diubah engkol menjadi gerak jarum naik turun menusuk kain.",
    ready: true,
  },
  "kaitSekociBawah": {
    photo: { src: assetUrl(photo2), credit: "www.kingmaxsew.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KAIT SEKOCI BAWAH",
    note: "Pengait berputar di bawah jarum yang menangkap loop benang atas mengunci jahitan kain penggunanya.",
    ready: true,
  },
  "mejaPenjahitRumahIndustri": {
    photo: { src: assetUrl(photo3), credit: "in.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · MEJA PENJAHIT RUMAH INDUSTRI",
    note: "Tempat mesin jahit menusuk kain beratus-ratus kali semenitnya membentuk pakaian dan produk tekstil penggunanya.",
    ready: true,
  },
  "mekanismeEngkolJarum": {
    photo: { src: assetUrl(photo4), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · MEKANISME ENGKOL JARUM",
    note: "Sistem engkol pengubah putaran roda tangan menjadi gerak vertikal jarum mesin jahit yang menusuk kainnya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "rodaTanganMesinJahit",
  "bab-1": "kaitSekociBawah",
  "bab-2": "mejaPenjahitRumahIndustri",
  "bab-3": "mekanismeEngkolJarum",
  "bab-4": "rodaTanganMesinJahit",
  "vonis": "kaitSekociBawah",
  "sesudahnya": "mejaPenjahitRumahIndustri"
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
