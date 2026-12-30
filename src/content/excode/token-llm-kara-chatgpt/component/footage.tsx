import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/tokenizer-bpe.png";
import photo2 from "../assets/photos/transformer-2017.png";
import photo3 from "../assets/photos/konteks-jendela-model.jpg";
import photo4 from "../assets/photos/prediksi-token-berikutnya.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "tokenizerBpe": {
    photo: { src: assetUrl(photo1), credit: "www.gabormelli.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · TOKENIZER BPE",
    note: "Algoritma subword yang memotong teks menjadi token-token input model.",
    ready: true,
  },
  "transformer2017": {
    photo: { src: assetUrl(photo2), credit: "domino.ai", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · TRANSFORMER 2017",
    note: "Arsitektur attention yang membaca seluruh konteks sekaligus.",
    ready: true,
  },
  "konteksJendelaModel": {
    photo: { src: assetUrl(photo3), credit: "em360tech.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · KONTEKS JENDELA MODEL",
    note: "Ruang memori token yang dapat ‘dibaca’ model dalam satu permintaan.",
    ready: true,
  },
  "prediksiTokenBerikutnya": {
    photo: { src: assetUrl(photo4), credit: "www.labellerr.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PREDIKSI TOKEN BERIKUTNYA",
    note: "Mekanisme autoregresif yang melahirkan teks token demi token.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "tokenizerBpe",
  "bab-1": "transformer2017",
  "bab-2": "konteksJendelaModel",
  "bab-3": "prediksiTokenBerikutnya",
  "bab-4": "tokenizerBpe",
  "vonis": "transformer2017",
  "sesudahnya": "konteksJendelaModel"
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
