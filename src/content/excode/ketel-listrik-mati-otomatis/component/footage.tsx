import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/strip-bimetal-ketel-listrik.webp";
import photo2 from "../assets/photos/uap-titik-didih-ketel.png";
import photo3 from "../assets/photos/dapur-rumah-pagi-hari.jpg";
import photo4 from "../assets/photos/sakelar-bimetal-uap-ketel.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "stripBimetalKetelListrik": {
    photo: { src: assetUrl(photo1), credit: "www.fictiv.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · STRIP BIMETAL KETEL LISTRIK",
    note: "Strip dwilogam peka uap yang melengkung memutuskan sakelar pemanas tepat saat air mendidih penuh.",
    ready: true,
  },
  "uapTitikDidihKetel": {
    photo: { src: assetUrl(photo2), credit: "app2top.ru", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · UAP TITIK DIDIH KETEL",
    note: "Uap air 100 derajat dari cerat ketel yang memanaskan strip bimetal hingga sakelar terputus otomatis.",
    ready: true,
  },
  "dapurRumahPagiHari": {
    photo: { src: assetUrl(photo3), credit: "www.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · DAPUR RUMAH PAGI HARI",
    note: "Tempat ketel listrik memanaskan air untuk teh kopi keluarga setiap pagi dengan bunyi klik matinya.",
    ready: true,
  },
  "sakelarBimetalUapKetel": {
    photo: { src: assetUrl(photo4), credit: "www.techradar.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · SAKELAR BIMETAL UAP KETEL",
    note: "Mekanisme tuas bimetal yang terpicu uap cerat untuk memutuskan elemen pemanas ketel listrik.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "stripBimetalKetelListrik",
  "bab-1": "uapTitikDidihKetel",
  "bab-2": "dapurRumahPagiHari",
  "bab-3": "sakelarBimetalUapKetel",
  "bab-4": "stripBimetalKetelListrik",
  "vonis": "uapTitikDidihKetel",
  "sesudahnya": "dapurRumahPagiHari"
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
