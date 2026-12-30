import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/oled.jpg";
import photo2 from "../assets/photos/lcd-led-backlight.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "oled": {
    photo: { src: assetUrl(photo1), credit: "Samsung Belgium", license: "CC BY 2.0", position: "center 18%" },
    label: "TOKOH · OLED",
    note: "Layar yang tiap pikselnya memancarkan cahaya sendiri dan bisa padam total.",
    ready: true,
  },
  "lcdLedBacklight": {
    photo: { src: assetUrl(photo2), credit: "Billjones94", license: "CC0", position: "center 18%" },
    label: "TOKOH · LCD + LED BACKLIGHT",
    note: "Panel kristal cair yang mengatur cahaya dari lampu latar di belakangnya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "oled",
  "bab-1": "lcdLedBacklight",
  "bab-2": "oled",
  "bab-3": "oled",
  "bab-4": "lcdLedBacklight",
  "vonis": "oled",
  "sesudahnya": "oled"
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
