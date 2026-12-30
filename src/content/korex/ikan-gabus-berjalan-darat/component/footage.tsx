import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/snakehead-gabus-berjalan.jpg";
import photo2 from "../assets/photos/organ-pernapasan-udara-gabus.webp";
import photo3 from "../assets/photos/rawa-dan-kolam-asia-tropis.jpg";
import photo4 from "../assets/photos/pengamatan-gabus-darat.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "snakeheadGabusBerjalan": {
    photo: { src: assetUrl(photo1), credit: "nationalzoo.si.edu", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SNAKEHEAD GABUS BERJALAN",
    note: "Ikan gabus Asia yang berjalan di darat dengan sirip dadanya dan bernapas udara langsung melalui organ insang tambahannya.",
    ready: true,
  },
  "organPernapasanUdaraGabus": {
    photo: { src: assetUrl(photo2), credit: "aquadiction.world", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · ORGAN PERNAPASAN UDARA GABUS",
    note: "Organ suprabrankial di atas insang yang memungkinkan gabus menyerap udara atmosfer langsung di darat keringnya.",
    ready: true,
  },
  "rawaDanKolamAsiaTropis": {
    photo: { src: assetUrl(photo3), credit: "ru.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · RAWA DAN KOLAM ASIA TROPIS",
    note: "Perairan tropis dangkal tempat gabus snakehead berjalan darat bermigrasi antar kolam di musim hujannya.",
    ready: true,
  },
  "pengamatanGabusDarat": {
    photo: { src: assetUrl(photo4), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PENGAMATAN GABUS DARAT",
    note: "Dokumentasi perilaku berjalan darat dan bernapas udara snakehead di rawa-rawa Asia tropis habitat aslinya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "snakeheadGabusBerjalan",
  "bab-1": "organPernapasanUdaraGabus",
  "bab-2": "rawaDanKolamAsiaTropis",
  "bab-3": "pengamatanGabusDarat",
  "bab-4": "snakeheadGabusBerjalan",
  "vonis": "organPernapasanUdaraGabus",
  "sesudahnya": "rawaDanKolamAsiaTropis"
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
