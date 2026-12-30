import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/orang-refleks-fotik.jpg";
import photo2 from "../assets/photos/jalur-parasimpatis.jpg";
import photo3 from "../assets/photos/di-bawah-matahari.jpg";
import photo4 from "../assets/photos/studi-prevalensi-keluarga.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "orangRefleksFotik": {
    photo: { src: assetUrl(photo1), credit: "www.epainassist.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · ORANG REFLEKS FOTIK",
    note: "Sekitar sepertiga populasi yang bersin menanggapi cahaya terang mendadak.",
    ready: true,
  },
  "jalurParasimpatis": {
    photo: { src: assetUrl(photo2), credit: "www.simplypsychology.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · JALUR PARASIMPATIS",
    note: "Sirkuit saraf otonom yang diduga terpicu sinyal cahaya kuat pada penderitanya.",
    ready: true,
  },
  "diBawahMatahari": {
    photo: { src: assetUrl(photo3), credit: "co.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · DI BAWAH MATAHARI",
    note: "Situasi klasik pemicu: keluar ruangan gelap menuju sinar terang tiba-tiba.",
    ready: true,
  },
  "studiPrevalensiKeluarga": {
    photo: { src: assetUrl(photo4), credit: "www.bilimoloji.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · STUDI PREVALENSI KELUARGA",
    note: "Penelitian yang menemukan sifat refleks ini cenderung menurun antarkerabat.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "orangRefleksFotik",
  "bab-1": "jalurParasimpatis",
  "bab-2": "diBawahMatahari",
  "bab-3": "studiPrevalensiKeluarga",
  "bab-4": "orangRefleksFotik",
  "vonis": "jalurParasimpatis",
  "sesudahnya": "diBawahMatahari"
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
