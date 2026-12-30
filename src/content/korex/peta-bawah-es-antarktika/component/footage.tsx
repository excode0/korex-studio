import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/dr-helen-ockenden.jpg";
import photo2 from "../assets/photos/lapisan-es-antarktika.jpg";
import photo3 from "../assets/photos/antarktika.jpg";
import photo4 from "../assets/photos/ribuan-bukit-baru-terpetakan.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "drHelenOckenden": {
    photo: { src: assetUrl(photo1), credit: "www.esa.int", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · DR HELEN OCKENDEN",
    note: "Pemimpin penelitian pemetaan bawah es Antarktika 2026.",
    ready: true,
  },
  "lapisanEsAntarktika": {
    photo: { src: assetUrl(photo2), credit: "www.asoc.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · LAPISAN ES ANTARKTIKA",
    note: "Selimut es benua yang menyembunyikan ribuan bukit dan lembah di bawahnya.",
    ready: true,
  },
  "antarktika": {
    photo: { src: assetUrl(photo3), credit: "www.nationalgeographic.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · ANTARKTIKA",
    note: "Benua kutub tempat bentang alam bawah es dipetakan dengan detail baru.",
    ready: true,
  },
  "ribuanBukitBaruTerpetakan": {
    photo: { src: assetUrl(photo4), credit: "www.antarctica.gov.au", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · RIBUAN BUKIT BARU TERPETAKAN",
    note: "Detail bentang alam bawah es yang terungkap dari gabungan data satelit dan gletser.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "drHelenOckenden",
  "bab-1": "lapisanEsAntarktika",
  "bab-2": "antarktika",
  "bab-3": "ribuanBukitBaruTerpetakan",
  "bab-4": "drHelenOckenden",
  "vonis": "lapisanEsAntarktika",
  "sesudahnya": "antarktika"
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
