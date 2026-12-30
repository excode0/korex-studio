import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/jarum-pentil-presta.jpg";
import photo2 from "../assets/photos/klep-satu-arah-ban.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "jarumPentilPresta": {
    photo: { src: assetUrl(photo1), credit: "No machine-readable author provided. Aezram assumed (based on copyright claims).", license: "CC BY-SA 2.5", position: "center 18%" },
    label: "TOKOH · JARUM PENTIL PRESTA",
    note: "Jarum pegas kecil di ujung pentil sepeda yang menutup rapat menahan udara ban dari dalam selalu keluar kembali.",
    ready: true,
  },
  "klepSatuArahBan": {
    photo: { src: assetUrl(photo2), credit: "Heather Smith", license: "CC BY 3.0", position: "center 50%" },
    label: "ARSIP · KLEP SATU ARAH BAN",
    note: "Mekanisme katup searah yang hanya membuka saat udara pompa menekan jarumnya dari luar masuk ke ban.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "jarumPentilPresta",
  "bab-1": "jarumPentilPresta",
  "bab-2": "klepSatuArahBan",
  "bab-3": "jarumPentilPresta",
  "bab-4": "klepSatuArahBan",
  "vonis": "jarumPentilPresta",
  "sesudahnya": "klepSatuArahBan"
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
