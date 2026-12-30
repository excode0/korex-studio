import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/fiona-broome.jpg";
import photo2 from "../assets/photos/ingatan-rekonstruktif.jpg";
import photo3 from "../assets/photos/ingatan-kolektif-daring.jpg";
import photo4 from "../assets/photos/daftar-contoh-yang-beredar.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "fionaBroome": {
    photo: { src: assetUrl(photo1), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · FIONA BROOME",
    note: "Penulis yang mempopulerkan istilah efek Mandela sekitar 2009.",
    ready: true,
  },
  "ingatanRekonstruktif": {
    photo: { src: assetUrl(photo2), credit: "chrishonn.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · INGATAN REKONSTRUKTIF",
    note: "Sifat ingatan yang dibangun ulang setiap dipanggil, bukan rekaman pasif.",
    ready: true,
  },
  "ingatanKolektifDaring": {
    photo: { src: assetUrl(photo3), credit: "knowingneurons.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · INGATAN KOLEKTIF DARING",
    note: "Ruang komunitas internet tempat ingatan bersama itu pertama dibicarakan.",
    ready: true,
  },
  "daftarContohYangBeredar": {
    photo: { src: assetUrl(photo4), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · DAFTAR CONTOH YANG BEREDAR",
    note: "Kumpulan detail populer (logo, karakter, jam) yang ternyata berbeda dari ingatan kolektif.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "fionaBroome",
  "bab-1": "ingatanRekonstruktif",
  "bab-2": "ingatanKolektifDaring",
  "bab-3": "daftarContohYangBeredar",
  "bab-4": "fionaBroome",
  "vonis": "ingatanRekonstruktif",
  "sesudahnya": "ingatanKolektifDaring"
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
