import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/telomerase-lobster-aktif.jpg";
import photo2 from "../assets/photos/lobster-seratus-tahun.jpg";
import photo3 from "../assets/photos/dasar-laut-atlantik-dingin.jpg";
import photo4 from "../assets/photos/penelitian-telomerase-lobster.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "telomeraseLobsterAktif": {
    photo: { src: assetUrl(photo1), credit: "www.britannica.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · TELOMERASE LOBSTER AKTIF",
    note: "Enzim pemanjang kromosom yang tetap aktif pada lobster dewasa menopang pembelahan sel tanpa kelelahan replikatif normalnya.",
    ready: true,
  },
  "lobsterSeratusTahun": {
    photo: { src: assetUrl(photo2), credit: "www.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · LOBSTER SERATUS TAHUN",
    note: "Lobster raksasa tua yang terus tumbuh dan bereproduksi sepanjang hidup lebih dari seabadnya di dasar laut dalam.",
    ready: true,
  },
  "dasarLautAtlantikDingin": {
    photo: { src: assetUrl(photo3), credit: "ru.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · DASAR LAUT ATLANTIK DINGIN",
    note: "Perairan dalam dingin tempat lobster raksasa tua terus tumbuh seumur hidupnya tanpa penuaan yang jelas.",
    ready: true,
  },
  "penelitianTelomeraseLobster": {
    photo: { src: assetUrl(photo4), credit: "www.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PENELITIAN TELOMERASE LOBSTER",
    note: "Studi penuaan komparatif yang menguji aktivitas telomerase dan pertumbuhan tanpa batas jelas pada lobster dewasa.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "telomeraseLobsterAktif",
  "bab-1": "lobsterSeratusTahun",
  "bab-2": "dasarLautAtlantikDingin",
  "bab-3": "penelitianTelomeraseLobster",
  "bab-4": "telomeraseLobsterAktif",
  "vonis": "lobsterSeratusTahun",
  "sesudahnya": "dasarLautAtlantikDingin"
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
