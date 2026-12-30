import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo2 from "../assets/photos/akp-hasdarmawan-dkk.png";
import photo3 from "../assets/photos/135-korban.jpg";
import photo4 from "../assets/photos/pengadilan-negeri-surabaya.jpg";
import photo5 from "../assets/photos/putusan-tgipf.jpg";
import photo6 from "../assets/photos/larangan-fifa-soal-gas-air-mata.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "akpHasdarmawanDkk": {
    photo: { src: assetUrl(photo2), credit: "Antara TV : Achmad Syaiful Afandi/Sandy Arizona/Rinto A Navis/Abdal A. Choirozzad", license: "CC BY 3.0", position: "center 18%" },
    label: "TOKOH · AKP HASDARMAWAN DKK.",
    note: "Tiga anggota kepolisian yang disidang lalu dinyatakan bebas oleh majelis.",
    ready: true,
  },
  "135Korban": {
    photo: { src: assetUrl(photo3), credit: "Antara TV : Achmad Syaiful Afandi/Sandy Arizona/Rinto A Navis/Abdal A. Choirozzad", license: "CC BY 3.0", position: "center 18%" },
    label: "TOKOH · 135 KORBAN",
    note: "Korban resmi terakhir menurut pemerintah/TGIPF, termasuk 2 polisi.",
    ready: true,
  },
  "pengadilanNegeriSurabaya": {
    photo: { src: assetUrl(photo4), credit: "consigliere ivan", license: "CC BY 2.0", position: "center 50%" },
    label: "ARSIP · PENGADILAN NEGERI SURABAYA",
    note: "Tempat sidang panpel & polisi (2023).",
    ready: true,
  },
  "putusanTgipf": {
    photo: { src: assetUrl(photo5), credit: "Antara TV : Achmad Syaiful Afandi/Sandy Arizona/Rinto A Navis/Abdal A. Choirozzad", license: "CC BY 3.0", position: "center 50%" },
    label: "ARSIP · PUTUSAN TGIPF",
    note: "Tim Gabungan Investigasi menyimpulkan kelalaian berlapis (Okt 2022).",
    ready: true,
  },
  "laranganFifaSoalGasAirMata": {
    photo: { src: assetUrl(photo6), credit: "Antara TV : Achmad Syaiful Afandi/Sandy Arizona/Rinto A Navis/Abdal A. Choirozzad", license: "CC BY 3.0", position: "center 50%" },
    label: "ARSIP · LARANGAN FIFA SOAL GAS AIR MATA",
    note: "Regulasi FIFA melarang gas air mata di stadion — pedoman TGIPF.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "akpHasdarmawanDkk",
  "bab-1": "akpHasdarmawanDkk",
  "bab-2": "135Korban",
  "bab-3": "pengadilanNegeriSurabaya",
  "bab-4": "putusanTgipf",
  "bab-5": "laranganFifaSoalGasAirMata",
  "bab-6": "akpHasdarmawanDkk",
  "vonis": "akpHasdarmawanDkk",
  "sesudahnya": "135Korban"
};

export function pickFootage(_c: CaseSeed, chapter: Chapter, salt = 0, chapterId?: string): FootagePick {
  const key = chapterId ?? chapter.id;
  const mapped = BY_CHAPTER[key];
  if (mapped) return PHOTOS[mapped];
  const keys = Object.keys(PHOTOS) as Array<keyof typeof PHOTOS>;
  return PHOTOS[keys[Math.abs(salt) % keys.length]];
}

export function Footage({ c, chapter, chapterId, salt = 0, ...rest }: FootageProps) {
  const pick = pickFootage(c, chapter, salt, chapterId);
  return <TNFootagePlate {...rest} slug={c.slug} chapterId={chapterId ?? chapter.id} photo={pick.photo} label={pick.label} note={pick.note}
      filename={`src/content/timenull/${c.slug}/assets/${chapterId ?? chapter.id}.mp4`} />;
}
