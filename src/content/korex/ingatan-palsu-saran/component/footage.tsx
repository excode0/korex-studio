import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/elizabeth-loftus.jpg";
import photo2 from "../assets/photos/efek-misinformasi.jpg";
import photo3 from "../assets/photos/laboratorium-psikologi.jpg";
import photo4 from "../assets/photos/eksperimen-kata-kerja-1974.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "elizabethLoftus": {
    photo: { src: assetUrl(photo1), credit: "www.simplypsychology.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · ELIZABETH LOFTUS",
    note: "Psikolog yang membuktikan ingatan dapat diubah informasi pasca-kejadian.",
    ready: true,
  },
  "efekMisinformasi": {
    photo: { src: assetUrl(photo2), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · EFEK MISINFORMASI",
    note: "Perubahan ingatan akibat saran atau informasi menyesatkan setelah peristiwa.",
    ready: true,
  },
  "laboratoriumPsikologi": {
    photo: { src: assetUrl(photo3), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · LABORATORIUM PSIKOLOGI",
    note: "Tempat eksperimen ingatan saksi mata dilakukan.",
    ready: true,
  },
  "eksperimenKataKerja1974": {
    photo: { src: assetUrl(photo4), credit: "practicalpie.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · EKSPERIMEN KATA KERJA 1974",
    note: "Studi Loftus & Palmer tentang smashed vs hit dan ingatan pecahan kaca.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "elizabethLoftus",
  "bab-1": "efekMisinformasi",
  "bab-2": "laboratoriumPsikologi",
  "bab-3": "eksperimenKataKerja1974",
  "bab-4": "elizabethLoftus",
  "vonis": "efekMisinformasi",
  "sesudahnya": "laboratoriumPsikologi"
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
