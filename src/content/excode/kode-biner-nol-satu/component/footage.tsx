import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/claude-shannon-1948.jpg";
import photo2 from "../assets/photos/ascii-1963.jpg";
import photo3 from "../assets/photos/sirkuit-digital.jpg";
import photo4 from "../assets/photos/byte-delapan-bit.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "claudeShannon1948": {
    photo: { src: assetUrl(photo1), credit: "www.instructables.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · CLAUDE SHANNON 1948",
    note: "Matematikawan yang menghubungkan aljabar Boolean dengan sirkuit sakelar.",
    ready: true,
  },
  "ascii1963": {
    photo: { src: assetUrl(photo2), credit: "ru.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · ASCII 1963",
    note: "Kode karakter yang memetakan huruf dan simbol menjadi angka biner.",
    ready: true,
  },
  "sirkuitDigital": {
    photo: { src: assetUrl(photo3), credit: "brainkart.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · SIRKUIT DIGITAL",
    note: "Ger bang logika yang bekerja hanya dengan dua keadaan tegangan.",
    ready: true,
  },
  "byteDelapanBit": {
    photo: { src: assetUrl(photo4), credit: "ru.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · BYTE DELAPAN BIT",
    note: "Kelompokan dasar delapan bit yang mewakili 256 nilai berbeda.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "claudeShannon1948",
  "bab-1": "ascii1963",
  "bab-2": "sirkuitDigital",
  "bab-3": "byteDelapanBit",
  "bab-4": "claudeShannon1948",
  "vonis": "ascii1963",
  "sesudahnya": "sirkuitDigital"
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
