import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/linus-torvalds.jpg";
import photo2 from "../assets/photos/kernel-linux.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "linusTorvalds": {
    photo: { src: assetUrl(photo1), credit: "Krd (photo) Von Sprat (crop/extraction)", license: "CC BY-SA 4.0", position: "center 18%" },
    label: "TOKOH · LINUS TORVALDS",
    note: "Pencipta kernel Linux yang diumumkan sebagai proyek hobi pada 1991.",
    ready: true,
  },
  "kernelLinux": {
    photo: { src: assetUrl(photo2), credit: "Dolda2000 , Adamantios", license: "Public domain", position: "center 18%" },
    label: "TOKOH · KERNEL LINUX",
    note: "Inti sistem operasi open-source yang dipakai jutaan perangkat.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "linusTorvalds",
  "bab-1": "linusTorvalds",
  "bab-2": "kernelLinux",
  "bab-3": "kernelLinux",
  "bab-4": "linusTorvalds",
  "vonis": "linusTorvalds",
  "sesudahnya": "kernelLinux"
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
