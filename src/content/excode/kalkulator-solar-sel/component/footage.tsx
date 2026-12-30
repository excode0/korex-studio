import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/sel-surya-kalkulator.jpg";
import photo2 from "../assets/photos/efek-fotovoltaik-silikon.webp";
import photo3 from "../assets/photos/meja-belajar-dan-kasir.webp";
import photo4 from "../assets/photos/layar-kristal-cair-kalkulator.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "selSuryaKalkulator": {
    photo: { src: assetUrl(photo1), credit: "www.energysage.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SEL SURYA KALKULATOR",
    note: "Panel silikon fotovoltaik kecil di permukaan kalkulator pengubah cahaya ruangan menjadi listrik mikro sirkuit hitungnya.",
    ready: true,
  },
  "efekFotovoltaikSilikon": {
    photo: { src: assetUrl(photo2), credit: "www.electrical4u.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · EFEK FOTOVOLTAIK SILIKON",
    note: "Fenomena sambungan semikonduktor yang mengubah foton cahaya menjadi tegangan listrik mikro pada sel suryanya.",
    ready: true,
  },
  "mejaBelajarDanKasir": {
    photo: { src: assetUrl(photo3), credit: "shunhongmetal.en.made-in-china.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · MEJA BELAJAR DAN KASIR",
    note: "Tempat kalkulator surya menghitung di bawah lampu ruangan dan cahaya Matahari setiap hari tanpa baterai cadangannya.",
    ready: true,
  },
  "layarKristalCairKalkulator": {
    photo: { src: assetUrl(photo4), credit: "www.webstaurantstore.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · LAYAR KRISTAL CAIR KALKULATOR",
    note: "Tampilan LCD hemat daya yang menyala oleh tegangan mikro sel surya kalkulator di bawah cahaya ruangan cukup.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "selSuryaKalkulator",
  "bab-1": "efekFotovoltaikSilikon",
  "bab-2": "mejaBelajarDanKasir",
  "bab-3": "layarKristalCairKalkulator",
  "bab-4": "selSuryaKalkulator",
  "vonis": "efekFotovoltaikSilikon",
  "sesudahnya": "mejaBelajarDanKasir"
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
