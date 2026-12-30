import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/pasangan-terpilin-kabel-lan.jpg";
import photo2 from "../assets/photos/sinyal-diferensial-berpasangan.png";
import photo3 from "../assets/photos/jaringan-kabel-rumah-kantor.jpg";
import photo4 from "../assets/photos/konektor-rj45-klip-pengunci.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "pasanganTerpilinKabelLan": {
    photo: { src: assetUrl(photo1), credit: "blog.solidsignal.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PASANGAN TERPILIN KABEL LAN",
    note: "Empat pasang kawat terpilin bersama kabel Ethernet RJ45 pembawa sinyal diferensial anti bising jaringan komputer penggunanya.",
    ready: true,
  },
  "sinyalDiferensialBerpasangan": {
    photo: { src: assetUrl(photo2), credit: "wiki2.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SINYAL DIFERENSIAL BERPASANGAN",
    note: "Tegangan berlawanan polaritas setiap pasangan kawat yang pembacaannya saling meniadakan interferensi luarnya di penerima jaringan.",
    ready: true,
  },
  "jaringanKabelRumahKantor": {
    photo: { src: assetUrl(photo3), credit: "www.wiringdigital.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · JARINGAN KABEL RUMAH KANTOR",
    note: "Instalasi kabel LAN RJ45 yang menghubungkan komputer-komputer jaringan rumah dan kantor penggunanya setiap hari.",
    ready: true,
  },
  "konektorRj45KlipPengunci": {
    photo: { src: assetUrl(photo4), credit: "www.adafruit.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · KONEKTOR RJ45 KLIP PENGUNCI",
    note: "Konektor ujung kabel LAN berklip pengunci yang menancap pada port jaringan komputer dan switch penggunanya dengan bunyi kliknya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "pasanganTerpilinKabelLan",
  "bab-1": "sinyalDiferensialBerpasangan",
  "bab-2": "jaringanKabelRumahKantor",
  "bab-3": "konektorRj45KlipPengunci",
  "bab-4": "pasanganTerpilinKabelLan",
  "vonis": "sinyalDiferensialBerpasangan",
  "sesudahnya": "jaringanKabelRumahKantor"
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
