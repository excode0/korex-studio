import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/wakelock-aplikasi.png";
import photo2 from "../assets/photos/prosesor-terjaga.png";
import photo3 from "../assets/photos/ponsel-semalaman.jpg";
import photo4 from "../assets/photos/statistik-penggunaan-baterai.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "wakelockAplikasi": {
    photo: { src: assetUrl(photo1), credit: "ru.joecomp.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · WAKELOCK APLIKASI",
    note: "Kunci prosesor yang menahan ponsel tetap terjaga oleh aplikasi latar tanpa layar menyala.",
    ready: true,
  },
  "prosesorTerjaga": {
    photo: { src: assetUrl(photo2), credit: "ru.joecomp.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PROSESOR TERJAGA",
    note: "Unit utama ponsel yang seharusnya tidur nyenyak saat layar padam berkepanjangan semalaman.",
    ready: true,
  },
  "ponselSemalaman": {
    photo: { src: assetUrl(photo3), credit: "blog.easyacc.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PONSEL SEMALAMAN",
    note: "Periode layar mati berjam-jam saat pengurasan latar diam-diam terakumulasi paling besar.",
    ready: true,
  },
  "statistikPenggunaanBaterai": {
    photo: { src: assetUrl(photo4), credit: "www.groovypost.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · STATISTIK PENGGUNAAN BATERAI",
    note: "Rincian sistem yang menunjukkan aplikasi penguras daya saat layar menyala dan padam.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "wakelockAplikasi",
  "bab-1": "prosesorTerjaga",
  "bab-2": "ponselSemalaman",
  "bab-3": "statistikPenggunaanBaterai",
  "bab-4": "wakelockAplikasi",
  "vonis": "prosesorTerjaga",
  "sesudahnya": "ponselSemalaman"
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
