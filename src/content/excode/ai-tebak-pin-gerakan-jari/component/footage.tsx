import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/gpt-6-3-astra.png";
import photo2 from "../assets/photos/intelligence-startup.jpg";
import photo3 from "../assets/photos/kamera-webcam-macbook.webp";
import photo4 from "../assets/photos/hasil-demo-4-dari-5.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "gpt63Astra": {
    photo: { src: assetUrl(photo1), credit: "openai.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · GPT-6.3 ASTRA",
    note: "Model OpenAI yang diklaim dapat menebak PIN dari gerakan jari pada demo Desember 2026.",
    ready: true,
  },
  "intelligenceStartup": {
    photo: { src: assetUrl(photo2), credit: "www.ortmoragency.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · INTELLIGENCE (STARTUP)",
    note: "Tim yang mempublikasikan demonstrasi tebakan PIN dari webcam pada Desember 2026.",
    ready: true,
  },
  "kameraWebcamMacbook": {
    photo: { src: assetUrl(photo3), credit: "flaviocopes.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · KAMERA WEBCAM MACBOOK",
    note: "Kamera uji yang disimulasikan sebagai perekaman diam-diam di tempat umum.",
    ready: true,
  },
  "hasilDemo4Dari5": {
    photo: { src: assetUrl(photo4), credit: "gorogly.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · HASIL DEMO 4 DARI 5",
    note: "Klaim tingkat keberhasilan tebakan PIN 4 digit dalam demonstrasi Intelligence.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "gpt63Astra",
  "bab-1": "intelligenceStartup",
  "bab-2": "kameraWebcamMacbook",
  "bab-3": "hasilDemo4Dari5",
  "bab-4": "gpt63Astra",
  "vonis": "intelligenceStartup",
  "sesudahnya": "kameraWebcamMacbook"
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
