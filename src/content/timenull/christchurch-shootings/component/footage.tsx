import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/brenton-tarrant.png";
import photo2 from "../assets/photos/51-korban-christchurch.jpg";
import photo3 from "../assets/photos/masjid-al-noor-christchurch.jpg";
import photo4 from "../assets/photos/pengadilan-tinggi-christchurch.jpg";
import photo5 from "../assets/photos/laporan-royal-commission-2020.jpg";
import photo6 from "../assets/photos/larangan-video-serangan-nz.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "brentonTarrant": {
    photo: { src: assetUrl(photo1), credit: "Automated biometric entry camera at Istanbul Airport", license: "Public domain", position: "center 18%" },
    label: "TOKOH · BRENTON TARRANT",
    note: "Mengaku bersalah 2020; terpidana pertama NZ tanpa kemungkinan parole.",
    ready: true,
  },
  "51KorbanChristchurch": {
    photo: { src: assetUrl(photo2), credit: "Michal Klajban", license: "CC BY-SA 4.0", position: "center 18%" },
    label: "TOKOH · 51 KORBAN CHRISTCHURCH",
    note: "Jemaah Al Noor & Linwood dari berbagai latar negara dan usia.",
    ready: true,
  },
  "masjidAlNoorChristchurch": {
    photo: { src: assetUrl(photo3), credit: "Michal Klajban", license: "CC BY-SA 4.0", position: "center 50%" },
    label: "ARSIP · MASJID AL NOOR, CHRISTCHURCH",
    note: "Lokasi serangan pertama, 15 Maret 2019.",
    ready: true,
  },
  "pengadilanTinggiChristchurch": {
    photo: { src: assetUrl(photo4), credit: "Bernard Spragg. NZ from Christchurch, New Zealand", license: "CC0", position: "center 50%" },
    label: "ARSIP · PENGADILAN TINGGI CHRISTCHURCH",
    note: "Tempat Tarrant dijatuhi seumur hidup tanpa parole (2020).",
    ready: true,
  },
  "laporanRoyalCommission2020": {
    photo: { src: assetUrl(photo5), credit: "Michal Klajban", license: "CC BY-SA 4.0", position: "center 50%" },
    label: "ARSIP · LAPORAN ROYAL COMMISSION (2020)",
    note: "Temuan kegagalan agensi keamanan NZ terhadap ancaman daring.",
    ready: true,
  },
  "laranganVideoSeranganNz": {
    photo: { src: assetUrl(photo6), credit: "Michal Klajban", license: "CC BY-SA 4.0", position: "center 50%" },
    label: "ARSIP · LARANGAN VIDEO SERANGAN (NZ)",
    note: "Pemerintah NZ melarang penyebaran video & manifesto penyerang.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "brentonTarrant",
  "bab-1": "51KorbanChristchurch",
  "bab-2": "masjidAlNoorChristchurch",
  "bab-3": "pengadilanTinggiChristchurch",
  "bab-4": "laporanRoyalCommission2020",
  "bab-5": "laranganVideoSeranganNz",
  "vonis": "brentonTarrant",
  "sesudahnya": "51KorbanChristchurch"
};

export function pickFootage(_c: CaseSeed, chapter: Chapter, salt = 0, chapterId?: string): FootagePick {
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
