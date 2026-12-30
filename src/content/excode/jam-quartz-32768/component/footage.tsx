import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/kristal-quartz-32768-hz.jpg";
import photo2 from "../assets/photos/sirkuit-pembagi-biner.jpg";
import photo3 from "../assets/photos/jam-tangan-pergelangan-harian.jpg";
import photo4 from "../assets/photos/frekuensi-32768-hertz-jam.webp";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "kristalQuartz32768Hz": {
    photo: { src: assetUrl(photo1), credit: "www.ebay.co.uk", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KRISTAL QUARTZ 32768 HZ",
    note: "Kristal kuarsa penggetar tepat 32768 kali per detik yang menjadi dasar hitungan waktu presisi jam tangan penggunanya.",
    ready: true,
  },
  "sirkuitPembagiBiner": {
    photo: { src: assetUrl(photo2), credit: "dqydj.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SIRKUIT PEMBAGI BINER",
    note: "Rangkaian digital pembagi frekuensi kristal berulang menjadi denyut satu detik sempurna penggerak jarum jamnya.",
    ready: true,
  },
  "jamTanganPergelanganHarian": {
    photo: { src: assetUrl(photo3), credit: "ru.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · JAM TANGAN PERGELANGAN HARIAN",
    note: "Perangkat waktu kuarsa yang kristalnya berdenyut 32768 kali per detik menggerakkan jarumnya setiap hari.",
    ready: true,
  },
  "frekuensi32768HertzJam": {
    photo: { src: assetUrl(photo4), credit: "ru-m.banggood.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · FREKUENSI 32768 HERTZ JAM",
    note: "Angka getaran kristal kuarsa standar industri jam tangan yang dipilih karena kemudahan pembagian biner digitalnya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "kristalQuartz32768Hz",
  "bab-1": "sirkuitPembagiBiner",
  "bab-2": "jamTanganPergelanganHarian",
  "bab-3": "frekuensi32768HertzJam",
  "bab-4": "kristalQuartz32768Hz",
  "vonis": "sirkuitPembagiBiner",
  "sesudahnya": "jamTanganPergelanganHarian"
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
