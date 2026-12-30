import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/lemur-ekor-cincin.jpg";
import photo2 from "../assets/photos/matahari-pagi-madagaskar.jpg";
import photo3 from "../assets/photos/hutan-berduri-madagaskar-selatan.jpg";
import photo4 from "../assets/photos/observasi-berjemur-lemur.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "lemurEkorCincin": {
    photo: { src: assetUrl(photo1), credit: "www.tokyo-zoo.net", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · LEMUR EKOR CINCIN",
    note: "Primata Madagaskar berekor cincin hitam-putih yang berjemur pagi tegak di atas batu hutan habitatnya.",
    ready: true,
  },
  "matahariPagiMadagaskar": {
    photo: { src: assetUrl(photo2), credit: "www.bigstockphoto.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · MATAHARI PAGI MADAGASKAR",
    note: "Sinar hangat pagi yang dicari lemur ekor cincin untuk menghangatkan tubuhnya yang kedinginan semalaman.",
    ready: true,
  },
  "hutanBerduriMadagaskarSelatan": {
    photo: { src: assetUrl(photo3), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · HUTAN BERDURI MADAGASKAR SELATAN",
    note: "Habitat kering selatan tempat lemur ekor cincin berjemur pagi di bebatuan dan cabang pohonnya.",
    ready: true,
  },
  "observasiBerjemurLemur": {
    photo: { src: assetUrl(photo4), credit: "photos.wildmadagascar.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · OBSERVASI BERJEMUR LEMUR",
    note: "Dokumentasi perilaku basking pagi lemur ekor cincin di habitat aslinya Madagaskar selatan.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "lemurEkorCincin",
  "bab-1": "matahariPagiMadagaskar",
  "bab-2": "hutanBerduriMadagaskarSelatan",
  "bab-3": "observasiBerjemurLemur",
  "bab-4": "lemurEkorCincin",
  "vonis": "matahariPagiMadagaskar",
  "sesudahnya": "hutanBerduriMadagaskarSelatan"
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
  return <KOFootagePlate {...rest} slug={c.slug} chapterId={chapterId ?? chapter.id} photo={pick.photo} label={pick.label} note={pick.note}
      placeholder={pick.ready === false}
      filename={`src/content/korex/${c.slug}/assets/${chapterId ?? chapter.id}.mp4`} />;
}
