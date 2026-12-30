import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/lisensi-mit-permisif.jpg";
import photo2 from "../assets/photos/lisensi-gpl-copyleft.jpg";
import photo3 from "../assets/photos/komunitas-pengembang-global.webp";
import photo4 from "../assets/photos/repositori-kode-publik.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "lisensiMitPermisif": {
    photo: { src: assetUrl(photo1), credit: "ms.codes", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · LISENSI MIT PERMISIF",
    note: "Lisensi bebas yang mengizinkan penggunaan, perubahan, dan penjualan turunan dengan pemberitahuan atribusi.",
    ready: true,
  },
  "lisensiGplCopyleft": {
    photo: { src: assetUrl(photo2), credit: "bookworm-online.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · LISENSI GPL COPYLEFT",
    note: "Lisensi yang mewajibkan karya turunan tetap terbuka dan membagikan kode sumbernya.",
    ready: true,
  },
  "komunitasPengembangGlobal": {
    photo: { src: assetUrl(photo3), credit: "fastercapital.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · KOMUNITAS PENGEMBANG GLOBAL",
    note: "Ribuan kontributor sukarelawan dan perusahaan yang bersama membangun proyek terbuka.",
    ready: true,
  },
  "repositoriKodePublik": {
    photo: { src: assetUrl(photo4), credit: "docs.github.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · REPOSITORI KODE PUBLIK",
    note: "Tempat kode sumber proyek terbuka disimpan dan dapat ditinjau siapa pun.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "lisensiMitPermisif",
  "bab-1": "lisensiGplCopyleft",
  "bab-2": "komunitasPengembangGlobal",
  "bab-3": "repositoriKodePublik",
  "bab-4": "lisensiMitPermisif",
  "vonis": "lisensiGplCopyleft",
  "sesudahnya": "komunitasPengembangGlobal"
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
