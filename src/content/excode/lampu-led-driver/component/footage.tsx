import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/driver-led-arus-konstan.jpg";
import photo2 from "../assets/photos/dioda-pemancar-led.png";
import photo3 from "../assets/photos/lampu-rumah-modern-led.jpg";
import photo4 from "../assets/photos/arus-konstan-driver-led.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "driverLedArusKonstan": {
    photo: { src: assetUrl(photo1), credit: "www.rmverlichting.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · DRIVER LED ARUS KONSTAN",
    note: "Sirkuit elektronik pengatur arus DC konstan ke dioda lampu LED yang mencegah panas berlebih dan menjaga kecerahan stabil lampunya.",
    ready: true,
  },
  "diodaPemancarLed": {
    photo: { src: assetUrl(photo2), credit: "www.mdpi.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · DIODA PEMANCAR LED",
    note: "Chip semikonduktor pemancar cahaya lampu LED yang cahayanya dijaga stabil oleh driver arus konstan di belakang panelnya.",
    ready: true,
  },
  "lampuRumahModernLed": {
    photo: { src: assetUrl(photo3), credit: "ledsupplier.co.uk", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · LAMPU RUMAH MODERN LED",
    note: "Ruangan rumah yang lampunya diterangi dioda LED berdriver arus konstan setiap malam harinya yang terang dan stabil.",
    ready: true,
  },
  "arusKonstanDriverLed": {
    photo: { src: assetUrl(photo4), credit: "www.stratuslight.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · ARUS KONSTAN DRIVER LED",
    note: "Pengaturan arus presisi driver yang menjaga dioda LED tidak kepanasan dan cahayanya tidak berkedip-kedip mengganggu penggunanya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "driverLedArusKonstan",
  "bab-1": "diodaPemancarLed",
  "bab-2": "lampuRumahModernLed",
  "bab-3": "arusKonstanDriverLed",
  "bab-4": "driverLedArusKonstan",
  "vonis": "diodaPemancarLed",
  "sesudahnya": "lampuRumahModernLed"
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
