import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/semut-api-solenopsis.jpg";
import photo2 from "../assets/photos/ratu-dan-larva-koloni.jpg";
import photo3 from "../assets/photos/dataran-banjir-amerika-selatan.jpg";
import photo4 from "../assets/photos/eksperimen-rakit-semut-api.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "semutApiSolenopsis": {
    photo: { src: assetUrl(photo1), credit: "ca.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SEMUT API SOLENOPSIS",
    note: "Semut Amerika Selatan invasif yang membentuk rakit hidup saat sarangnya kebanjiran.",
    ready: true,
  },
  "ratuDanLarvaKoloni": {
    photo: { src: assetUrl(photo2), credit: "www.thewildmartin.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · RATU DAN LARVA KOLONI",
    note: "Anggota paling berharga yang diselamatkan di atas rakit tubuh para pekerja koloninya.",
    ready: true,
  },
  "dataranBanjirAmerikaSelatan": {
    photo: { src: assetUrl(photo3), credit: "en.mercopress.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · DATARAN BANJIR AMERIKA SELATAN",
    note: "Habitat rawa tempat koloni semut api rutin menghadapi banjir musiman sarangnya.",
    ready: true,
  },
  "eksperimenRakitSemutApi": {
    photo: { src: assetUrl(photo4), credit: "www.idntimes.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · EKSPERIMEN RAKIT SEMUT API",
    note: "Percobaan laboratorium yang merekam pembentukan dan ketahanan rakit hidup Solenopsis.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "semutApiSolenopsis",
  "bab-1": "ratuDanLarvaKoloni",
  "bab-2": "dataranBanjirAmerikaSelatan",
  "bab-3": "eksperimenRakitSemutApi",
  "bab-4": "semutApiSolenopsis",
  "vonis": "ratuDanLarvaKoloni",
  "sesudahnya": "dataranBanjirAmerikaSelatan"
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
