import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/pantulan-dalam-total.jpg";
import photo2 from "../assets/photos/pulsa-laser-wdm.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "pantulanDalamTotal": {
    photo: { src: assetUrl(photo1), credit: "yellowcloud from Germany", license: "CC BY 2.0", position: "center 18%" },
    label: "TOKOH · PANTULAN DALAM TOTAL",
    note: "Mekanisme cahaya memantul di dalam inti serat tanpa bocor keluar.",
    ready: true,
  },
  "pulsaLaserWdm": {
    photo: { src: assetUrl(photo2), credit: "JFVelasquez Floro", license: "CC BY-SA 4.0", position: "center 50%" },
    label: "ARSIP · PULSA LASER WDM",
    note: "Sinyal cahaya multi-panjang gelombang yang membawa terabit data sekaligus.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "pantulanDalamTotal",
  "bab-1": "pantulanDalamTotal",
  "bab-2": "pulsaLaserWdm",
  "bab-3": "pantulanDalamTotal",
  "bab-4": "pantulanDalamTotal",
  "vonis": "pulsaLaserWdm",
  "sesudahnya": "pulsaLaserWdm"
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
