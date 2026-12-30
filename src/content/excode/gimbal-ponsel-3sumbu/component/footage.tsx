import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/motor-brushless-gimbal.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "motorBrushlessGimbal": {
    photo: { src: assetUrl(photo1), credit: "Utrezz0707", license: "CC BY-SA 4.0", position: "center 18%" },
    label: "TOKOH · MOTOR BRUSHLESS GIMBAL",
    note: "Motor tanpa sikat tiga poros penstabil kamera yang berputar berlawanan mengoreksi goyangan tangan penggunanya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "motorBrushlessGimbal",
  "bab-1": "motorBrushlessGimbal",
  "bab-2": "motorBrushlessGimbal",
  "bab-3": "motorBrushlessGimbal",
  "bab-4": "motorBrushlessGimbal",
  "vonis": "motorBrushlessGimbal",
  "sesudahnya": "motorBrushlessGimbal"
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
