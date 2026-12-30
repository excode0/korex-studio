import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/compiler-fortran-ibm.png";
import photo2 from "../assets/photos/intermediate-representation.png";
import photo3 from "../assets/photos/bahasa-pemrograman.webp";
import photo4 from "../assets/photos/executable-hasil-kompilasi.webp";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "compilerFortranIbm": {
    photo: { src: assetUrl(photo1), credit: "codedamn.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · COMPILER FORTRAN IBM",
    note: "Implementasi komersial awal penerjemah bahasa tingkat tinggi pada 1957.",
    ready: true,
  },
  "intermediateRepresentation": {
    photo: { src: assetUrl(photo2), credit: "www.guru99.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · INTERMEDIATE REPRESENTATION",
    note: "Bentuk antara kode sumber dan mesin yang dioptimasi compiler.",
    ready: true,
  },
  "bahasaPemrograman": {
    photo: { src: assetUrl(photo3), credit: "newtum.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · BAHASA PEMROGRAMAN",
    note: "Kode sumber manusia yang diterjemahkan compiler ke mesin.",
    ready: true,
  },
  "executableHasilKompilasi": {
    photo: { src: assetUrl(photo4), credit: "usemynotes.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · EXECUTABLE HASIL KOMPILASI",
    note: "Berkas instruksi mesin yang dihasilkan compiler untuk dijalankan CPU.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "compilerFortranIbm",
  "bab-1": "intermediateRepresentation",
  "bab-2": "bahasaPemrograman",
  "bab-3": "executableHasilKompilasi",
  "bab-4": "compilerFortranIbm",
  "vonis": "intermediateRepresentation",
  "sesudahnya": "bahasaPemrograman"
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
