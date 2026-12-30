import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/elemen-oven-atas-bawah.jpg";
import photo2 from "../assets/photos/kipas-konveksi-oven.jpg";
import photo3 from "../assets/photos/dapur-rumah-oven-listrik.jpg";
import photo4 from "../assets/photos/radiasi-inframerah-elemen-panas.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "elemenOvenAtasBawah": {
    photo: { src: assetUrl(photo1), credit: "hometechfocus.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · ELEMEN OVEN ATAS BAWAH",
    note: "Kumparan nichrome berpendar oven listrik pada langit-langit dan lantai ruang panggang pemancar kalor inframerahnya ke makanan penggunanya.",
    ready: true,
  },
  "kipasKonveksiOven": {
    photo: { src: assetUrl(photo2), credit: "www.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KIPAS KONVEKSI OVEN",
    note: "Kipas sirkulasi udara panas oven modern yang mengedarkan kalor elemen merata ke seluruh ruang panggang makanan penggunanya.",
    ready: true,
  },
  "dapurRumahOvenListrik": {
    photo: { src: assetUrl(photo3), credit: "uk.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · DAPUR RUMAH OVEN LISTRIK",
    note: "Ruang panggang listrik tempat elemen berpendar atas bawah memanggang makanan keluarga penggunanya setiap hari.",
    ready: true,
  },
  "radiasiInframerahElemenPanas": {
    photo: { src: assetUrl(photo4), credit: "testbook.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · RADIASI INFRAMERAH ELEMEN PANAS",
    note: "Pancaran kalor tak terlihat dari elemen berpendar oven yang memanaskan permukaan makanan langsung di ruang panggangnya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "elemenOvenAtasBawah",
  "bab-1": "kipasKonveksiOven",
  "bab-2": "dapurRumahOvenListrik",
  "bab-3": "radiasiInframerahElemenPanas",
  "bab-4": "elemenOvenAtasBawah",
  "vonis": "kipasKonveksiOven",
  "sesudahnya": "dapurRumahOvenListrik"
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
