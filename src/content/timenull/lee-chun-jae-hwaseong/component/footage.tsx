import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/lee-chun-jae.jpg";
import photo2 from "../assets/photos/korban-hwaseong-berantai.jpg";
import photo3 from "../assets/photos/hwaseong-korea-selatan.jpg";
import photo4 from "../assets/photos/identifikasi-dna-2019.webp";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "leeChunJae": {
    photo: { src: assetUrl(photo1), credit: "www.mk.co.kr", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · LEE CHUN-JAE",
    note: "Tersangka DNA Hwaseong Korea Selatan yang wafat di penjara 1994 sebelum dakwaan pembunuhan berantai itu diajukan kepadanya.",
    ready: true,
  },
  "korbanHwaseongBerantai": {
    photo: { src: assetUrl(photo2), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KORBAN HWASEONG BERANTAI",
    note: "Sepuluh perempuan dan gadis korban pembunuhan berantai Hwaseong 1986 hingga 1991 yang kasus DNA-nya mengarah pada Lee.",
    ready: true,
  },
  "hwaseongKoreaSelatan": {
    photo: { src: assetUrl(photo3), credit: "ru.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · HWASEONG, KOREA SELATAN",
    note: "Kota provinsi Gyeonggi tempat sepuluh pembunuhan berantai 1986 hingga 1991 terjadi yang tak terpecahkan selama puluhan tahun.",
    ready: true,
  },
  "identifikasiDna2019": {
    photo: { src: assetUrl(photo4), credit: "www.slideshare.net", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · IDENTIFIKASI DNA 2019",
    note: "Pengumuman kepolisian Korea Selatan 2019 yang menghubungkan DNA Lee Chun-jae dengan tiga lokasi pembunuhan Hwaseong lama.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "leeChunJae",
  "bab-1": "korbanHwaseongBerantai",
  "bab-2": "hwaseongKoreaSelatan",
  "bab-3": "identifikasiDna2019",
  "bab-4": "leeChunJae",
  "vonis": "korbanHwaseongBerantai",
  "sesudahnya": "hwaseongKoreaSelatan"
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
