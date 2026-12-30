import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/negosiasi-usb-pd.jpg";
import photo2 from "../assets/photos/chip-pengaman-baterai.png";
import photo3 from "../assets/photos/kabel-usb-c-bersertifikat.webp";
import photo4 from "../assets/photos/profil-daya-usb-pd.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "negosiasiUsbPd": {
    photo: { src: assetUrl(photo1), credit: "www.simplexitypd.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · NEGOSIASI USB-PD",
    note: "Protokol jabat tangan digital yang menyepakati tegangan dan arus pengisian antara kedua ujung kabel.",
    ready: true,
  },
  "chipPengamanBaterai": {
    photo: { src: assetUrl(photo2), credit: "www.rdbatteries.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · CHIP PENGAMAN BATERAI",
    note: "Sirkuit perangkat yang menurunkan daya saat suhu baterai naik demi keselamatan pengisian cepatnya.",
    ready: true,
  },
  "kabelUsbCBersertifikat": {
    photo: { src: assetUrl(photo3), credit: "id.made-in-china.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · KABEL USB-C BERSERTIFIKAT",
    note: "Kabel yang ikut menegosiasikan kemampuan dayanya agar aliran watt besar hanya terjadi bila aman.",
    ready: true,
  },
  "profilDayaUsbPd": {
    photo: { src: assetUrl(photo4), credit: "www.tomshardware.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PROFIL DAYA USB-PD",
    note: "Daftar kombinasi tegangan dan arus yang ditawarkan charger dan dipilih ponsel untuk diterima.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "negosiasiUsbPd",
  "bab-1": "chipPengamanBaterai",
  "bab-2": "kabelUsbCBersertifikat",
  "bab-3": "profilDayaUsbPd",
  "bab-4": "negosiasiUsbPd",
  "vonis": "chipPengamanBaterai",
  "sesudahnya": "kabelUsbCBersertifikat"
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
