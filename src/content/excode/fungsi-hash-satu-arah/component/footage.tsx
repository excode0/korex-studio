import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/sha-256.png";
import photo2 from "../assets/photos/avalanche-effect.png";
import photo3 from "../assets/photos/sistem-verifikasi-file.jpg";
import photo4 from "../assets/photos/perubahan-input-mengubah-total.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "sha256": {
    photo: { src: assetUrl(photo1), credit: "www.bitcoininsider.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SHA-256",
    note: "Fungsi hash populer dengan keluaran tetap 256 bit (64 karakter heksadesimal).",
    ready: true,
  },
  "avalancheEffect": {
    photo: { src: assetUrl(photo2), credit: "crypto.stackexchange.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · AVALANCHE EFFECT",
    note: "Sifat perubahan kecil pada input menghasilkan perubahan total pada keluaran hash.",
    ready: true,
  },
  "sistemVerifikasiFile": {
    photo: { src: assetUrl(photo3), credit: "brainkart.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · SISTEM VERIFIKASI FILE",
    note: "Tempat hash dipakai memeriksa integritas unduhan dan data.",
    ready: true,
  },
  "perubahanInputMengubahTotal": {
    photo: { src: assetUrl(photo4), credit: "www.geeksforgeeks.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PERUBAHAN INPUT MENGUBAH TOTAL",
    note: "Perbedaan keluaran hash yang drastis akibat perubahan satu karakter saja.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "sha256",
  "bab-1": "avalancheEffect",
  "bab-2": "sistemVerifikasiFile",
  "bab-3": "perubahanInputMengubahTotal",
  "bab-4": "sha256",
  "vonis": "avalancheEffect",
  "sesudahnya": "sistemVerifikasiFile"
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
