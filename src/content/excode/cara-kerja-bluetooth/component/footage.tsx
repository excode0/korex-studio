import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/headphone-bluetooth.jpg";
import photo2 from "../assets/photos/beacon-ble.jpg";
import photo3 from "../assets/photos/frekuensi-2-4-ghz.png";
import photo4 from "../assets/photos/proses-pairing-perangkat.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "headphoneBluetooth": {
    photo: { src: assetUrl(photo1), credit: "www.hughes.co.uk", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · HEADPHONE BLUETOOTH",
    note: "Perangkat audio nirkabel yang berpasangan dengan ponsel untuk menerima suara stereo.",
    ready: true,
  },
  "beaconBle": {
    photo: { src: assetUrl(photo2), credit: "kod.ru", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · BEACON BLE",
    note: "Pemancar bluetooth hemat daya yang menyiarkan paket kecil bertahun-tahun dari baterai koin.",
    ready: true,
  },
  "frekuensi24Ghz": {
    photo: { src: assetUrl(photo3), credit: "www.antennacompany.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · FREKUENSI 2,4 GHZ",
    note: "Pita radio bebas tempat bluetooth klasik dan BLE lompat antar kanal kecil saat bekerja.",
    ready: true,
  },
  "prosesPairingPerangkat": {
    photo: { src: assetUrl(photo4), credit: "www.wikihow.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PROSES PAIRING PERANGKAT",
    note: "Negosiasi penemuan dan kunci sesi yang membuka profil audio atau data antar perangkat.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "headphoneBluetooth",
  "bab-1": "beaconBle",
  "bab-2": "frekuensi24Ghz",
  "bab-3": "prosesPairingPerangkat",
  "bab-4": "headphoneBluetooth",
  "vonis": "beaconBle",
  "sesudahnya": "frekuensi24Ghz"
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
