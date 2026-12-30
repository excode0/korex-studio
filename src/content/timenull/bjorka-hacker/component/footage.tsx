import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/bjorka-akun.jpg";
import photo2 from "../assets/photos/tersangka-berinisial-mah.webp";
import photo3 from "../assets/photos/ruang-siber-forum-gelap.jpg";
import photo4 from "../assets/photos/kominfo-bssn-jakarta.jpg";
import photo5 from "../assets/photos/data-kpu-279-juta-baris-klaim.jpg";
import photo6 from "../assets/photos/uu-pelindungan-data-pribadi-27-2022.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "bjorkaAkun": {
    photo: { src: assetUrl(photo1), credit: "bjorka.ru", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · ‘BJORKA’ (AKUN)",
    note: "Persona di forum gelap yang mengklaim membocorkan data Indonesia.",
    ready: true,
  },
  "tersangkaBerinisialMah": {
    photo: { src: assetUrl(photo2), credit: "bjorka.ru", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · TERSANGKA BERINISIAL MAH",
    note: "Diumumkan pemerintah Sep 2022; membantah sebagai Bjorka.",
    ready: true,
  },
  "ruangSiberForumGelap": {
    photo: { src: assetUrl(photo3), credit: "radarbanjarmasin.jawapos.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · RUANG SIBER (FORUM GELAP)",
    note: "Tempat data diklaim dijual — di luar yurisdiksi langsung Indonesia.",
    ready: true,
  },
  "kominfoBssnJakarta": {
    photo: { src: assetUrl(photo4), credit: "id.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · KOMINFO & BSSN, JAKARTA",
    note: "Institusi yang mengumumkan respons & regulasi PDP.",
    ready: true,
  },
  "dataKpu279JutaBarisKlaim": {
    photo: { src: assetUrl(photo5), credit: "bjorka.ru", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · DATA KPU 279 JUTA BARIS (KLAIM)",
    note: "Bocoran terbesar yang diklaim Bjorka, Sep 2022.",
    ready: true,
  },
  "uuPelindunganDataPribadi272022": {
    photo: { src: assetUrl(photo6), credit: "digiserve.co.id", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · UU PELINDUNGAN DATA PRIBADI 27/2022",
    note: "Regulasi yang lahir di tengah gelombang kebocoran.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "bjorkaAkun",
  "bab-1": "tersangkaBerinisialMah",
  "bab-2": "ruangSiberForumGelap",
  "bab-3": "kominfoBssnJakarta",
  "bab-4": "dataKpu279JutaBarisKlaim",
  "bab-5": "uuPelindunganDataPribadi272022",
  "vonis": "bjorkaAkun",
  "sesudahnya": "tersangkaBerinisialMah"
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
  return <TNFootagePlate {...rest} slug={c.slug} chapterId={chapterId ?? chapter.id} photo={pick.photo} label={pick.label} note={pick.note}
      filename={`src/content/timenull/${c.slug}/assets/${chapterId ?? chapter.id}.mp4`} />;
}
