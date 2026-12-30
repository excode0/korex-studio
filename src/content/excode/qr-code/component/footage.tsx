import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/masahiro-hara.jpg";
import photo2 from "../assets/photos/jepang.jpg";
import photo3 from "../assets/photos/kode-qr-contoh.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "masahiroHara": {
    photo: { src: assetUrl(photo1), credit: "Qargo", license: "CC BY-SA 4.0", position: "center 18%" },
    label: "TOKOH · MASAHIRO HARA",
    note: "Insinyur Denso Wave yang menciptakan QR Code pada 1994.",
    ready: true,
  },
  "jepang": {
    photo: { src: assetUrl(photo2), credit: "Ermell", license: "CC BY-SA 4.0", position: "center 50%" },
    label: "ARSIP · JEPANG",
    note: "Negara asal QR Code, dikembangkan di Denso Wave pada 1994.",
    ready: true,
  },
  "kodeQrContoh": {
    photo: { src: assetUrl(photo3), credit: "Superplural", license: "CC BY 4.0", position: "center 50%" },
    label: "ARSIP · KODE QR CONTOH",
    note: "Foto contoh kode QR. Footage asli menyusul setelah approve visual; slotnya sudah disiapkan sebagai placeholder berukuran sama.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "masahiroHara",
  "bab-1": "jepang",
  "bab-2": "kodeQrContoh",
  "bab-3": "kodeQrContoh",
  "bab-4": "jepang",
  "vonis": "masahiroHara",
  "sesudahnya": "masahiroHara"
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
  return <EXFootagePlate {...rest} slug={c.slug} chapterId={chapterId ?? chapter.id} photo={pick.photo} label={pick.label} note={pick.note}
      placeholder={pick.ready === false}
      filename={`src/content/excode/${c.slug}/assets/${chapterId ?? chapter.id}.mp4`} />;
}
