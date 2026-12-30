import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/sinyal-familiaritas.jpg";
import photo2 from "../assets/photos/ingatan-episodis.jpg";
import photo3 from "../assets/photos/ruangan-baru-yang-terasa-akrab.jpg";
import photo4 from "../assets/photos/survei-prevalensi-umum.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "sinyalFamiliaritas": {
    photo: { src: assetUrl(photo1), credit: "pmc.ncbi.nlm.nih.gov", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SINYAL FAMILIARITAS",
    note: "Sistem otak yang memberi rasa sudah pernah tanpa ingatan pendukung.",
    ready: true,
  },
  "ingatanEpisodis": {
    photo: { src: assetUrl(photo2), credit: "pmc.ncbi.nlm.nih.gov", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · INGATAN EPISODIS",
    note: "Sistem ingatan peristiwa spesifik yang tidak ikut menyala pada déjà vu.",
    ready: true,
  },
  "ruanganBaruYangTerasaAkrab": {
    photo: { src: assetUrl(photo3), credit: "www.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · RUANGAN BARU YANG TERASA AKRAB",
    note: "Situasi baru persis tempat déjà vu biasanya menyerang.",
    ready: true,
  },
  "surveiPrevalensiUmum": {
    photo: { src: assetUrl(photo4), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · SURVEI PREVALENSI UMUM",
    note: "Data populasi yang menunjukkan mayoritas orang pernah mengalami déjà vu.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "sinyalFamiliaritas",
  "bab-1": "ingatanEpisodis",
  "bab-2": "ruanganBaruYangTerasaAkrab",
  "bab-3": "surveiPrevalensiUmum",
  "bab-4": "sinyalFamiliaritas",
  "vonis": "ingatanEpisodis",
  "sesudahnya": "ruanganBaruYangTerasaAkrab"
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
