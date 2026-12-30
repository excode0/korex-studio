import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/quadcopter.jpg";
import photo2 from "../assets/photos/pengendali-penerbangan-pid.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "quadcopter": {
    photo: { src: assetUrl(photo1), credit: "Josh Sorenson", license: "CC0", position: "center 18%" },
    label: "TOKOH · QUADCOPTER",
    note: "Drone empat motor yang terbang dengan kemiringan dan diferensiasi thrust.",
    ready: true,
  },
  "pengendaliPenerbanganPid": {
    photo: { src: assetUrl(photo2), credit: "SilverStar at English Wikipedia", license: "CC BY-SA 3.0", position: "center 18%" },
    label: "TOKOH · PENGENDALI PENERBANGAN PID",
    note: "Komputer imbang yang membetulkan sikap drone ribuan kali per detik.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "quadcopter",
  "bab-1": "quadcopter",
  "bab-2": "quadcopter",
  "bab-3": "pengendaliPenerbanganPid",
  "bab-4": "pengendaliPenerbanganPid",
  "vonis": "quadcopter",
  "sesudahnya": "pengendaliPenerbanganPid"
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
