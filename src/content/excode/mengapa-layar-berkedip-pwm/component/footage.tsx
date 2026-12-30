import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/pwm-pulse-width-modulation.jpg";
import photo2 from "../assets/photos/video-gerak-lambat-layar.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "pwmPulseWidthModulation": {
    photo: { src: assetUrl(photo1), credit: "Roonie.02", license: "CC0", position: "center 18%" },
    label: "TOKOH · PWM (PULSE-WIDTH MODULATION)",
    note: "Teknik mengatur terang layar dengan menyalakan-mematikan LED bergantian.",
    ready: true,
  },
  "videoGerakLambatLayar": {
    photo: { src: assetUrl(photo2), credit: "Roonie.02", license: "CC0", position: "center 50%" },
    label: "ARSIP · VIDEO GERAK LAMBAT LAYAR",
    note: "Rekaman kamera gerak lambat yang memperlihatkan kedipan layar LED.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "pwmPulseWidthModulation",
  "bab-1": "videoGerakLambatLayar",
  "bab-2": "pwmPulseWidthModulation",
  "bab-3": "videoGerakLambatLayar",
  "bab-4": "pwmPulseWidthModulation",
  "vonis": "pwmPulseWidthModulation",
  "sesudahnya": "videoGerakLambatLayar"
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
