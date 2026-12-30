import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/jamur-mikoriza.jpg";
import photo2 from "../assets/photos/pohon-inang-hutan.png";
import photo3 from "../assets/photos/hutan-global.jpg";
import photo4 from "../assets/photos/studi-transfer-karbon.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "jamurMikoriza": {
    photo: { src: assetUrl(photo1), credit: "goodroot.ru", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · JAMUR MIKORIZA",
    note: "Benang jamur bersimbiosis yang menghubungkan akar banyak pohon dalam satu jaringan bawah tanah.",
    ready: true,
  },
  "pohonInangHutan": {
    photo: { src: assetUrl(photo2), credit: "en.wikipedia.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · POHON INANG HUTAN",
    note: "Pohon-pohon yang bertukar air dan nutrisi lewat perantara jaringan jamur di akarnya.",
    ready: true,
  },
  "hutanGlobal": {
    photo: { src: assetUrl(photo3), credit: "www.waldwissen.net", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · HUTAN GLOBAL",
    note: "Ekosistem tempat hampir semua pohon darat bergantung pada kemitraan mikoriza akarnya.",
    ready: true,
  },
  "studiTransferKarbon": {
    photo: { src: assetUrl(photo4), credit: "www.mdpi.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · STUDI TRANSFER KARBON",
    note: "Penelitian pelacakan isotop yang mengukur perpindahan nutrisi antarpohon lewat jamur.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "jamurMikoriza",
  "bab-1": "pohonInangHutan",
  "bab-2": "hutanGlobal",
  "bab-3": "studiTransferKarbon",
  "bab-4": "jamurMikoriza",
  "vonis": "pohonInangHutan",
  "sesudahnya": "hutanGlobal"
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
