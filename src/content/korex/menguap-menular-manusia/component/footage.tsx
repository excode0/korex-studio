import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/penguap-pertama.jpg";
import photo2 from "../assets/photos/pengamat-ikut-menguap.png";
import photo3 from "../assets/photos/ruangan-bersama.jpg";
import photo4 from "../assets/photos/eksperimen-video-menguap.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "penguapPertama": {
    photo: { src: assetUrl(photo1), credit: "www.advancedsciencenews.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PENGUAP PERTAMA",
    note: "Orang yang menguap dan memicu penularan ke pengamat di sekitarnya secara refleks.",
    ready: true,
  },
  "pengamatIkutMenguap": {
    photo: { src: assetUrl(photo2), credit: "www.calmclinic.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PENGAMAT IKUT MENGUAP",
    note: "Orang yang Mulutnya ikut terbuka refleks setelah menyaksikan penguapan orang lain.",
    ready: true,
  },
  "ruanganBersama": {
    photo: { src: assetUrl(photo3), credit: "ru.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · RUANGAN BERSAMA",
    note: "Tempat penularan menguap menyebar berurutan dari satu orang ke banyak orang.",
    ready: true,
  },
  "eksperimenVideoMenguap": {
    photo: { src: assetUrl(photo4), credit: "www.scirp.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · EKSPERIMEN VIDEO MENGUAP",
    note: "Pengujian laboratorium yang memutar video menguap dan menghitung respons pengamat.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "penguapPertama",
  "bab-1": "pengamatIkutMenguap",
  "bab-2": "ruanganBersama",
  "bab-3": "eksperimenVideoMenguap",
  "bab-4": "penguapPertama",
  "vonis": "pengamatIkutMenguap",
  "sesudahnya": "ruanganBersama"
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
