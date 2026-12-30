import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/von-ahn-dkk.png";
import photo2 from "../assets/photos/recaptcha.png";
import photo3 from "../assets/photos/formulir-web.png";
import photo4 from "../assets/photos/label-gambar-jalanan.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "vonAhnDkk": {
    photo: { src: assetUrl(photo1), credit: "craftum.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · VON AHN DKK.",
    note: "Tim Carnegie Mellon yang memperkenalkan CAPTCHA di awal 2000-an.",
    ready: true,
  },
  "recaptcha": {
    photo: { src: assetUrl(photo2), credit: "ru.ruwiki.ru", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · RECAPTCHA",
    note: "Versi Google yang memakai tantangan gambar dan analisis perilaku.",
    ready: true,
  },
  "formulirWeb": {
    photo: { src: assetUrl(photo3), credit: "www.imperva.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · FORMULIR WEB",
    note: "Gerbang tempat CAPTCHA memisahkan manusia dari bot otomatis.",
    ready: true,
  },
  "labelGambarJalanan": {
    photo: { src: assetUrl(photo4), credit: "itproger.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · LABEL GAMBAR JALANAN",
    note: "Klik klasifikasi objek pada gambar yang menjadi data pelatihan berguna.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "vonAhnDkk",
  "bab-1": "recaptcha",
  "bab-2": "formulirWeb",
  "bab-3": "labelGambarJalanan",
  "bab-4": "vonAhnDkk",
  "vonis": "recaptcha",
  "sesudahnya": "formulirWeb"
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
