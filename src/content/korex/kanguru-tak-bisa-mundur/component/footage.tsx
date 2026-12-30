import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/kanguru-merah.jpg";
import photo2 from "../assets/photos/ekor-tripod-kanguru.jpg";
import photo3 from "../assets/photos/pedalaman-australia.jpg";
import photo4 from "../assets/photos/biomekanika-lompatan-kanguru.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "kanguruMerah": {
    photo: { src: assetUrl(photo1), credit: "www.discoverwildlife.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KANGURU MERAH",
    note: "Marsupial melompat Australia yang tidak dapat melangkah mundur karena anatomi kakinya.",
    ready: true,
  },
  "ekorTripodKanguru": {
    photo: { src: assetUrl(photo2), credit: "en.wikipedia.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · EKOR TRIPOD KANGURU",
    note: "Ekor berotot kuat yang berfungsi menopang dan menggerakkan tubuh kanguru seperti kaki kelima.",
    ready: true,
  },
  "pedalamanAustralia": {
    photo: { src: assetUrl(photo3), credit: "au.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PEDALAMAN AUSTRALIA",
    note: "Habitat kering tempat kanguru melompat jauh ke depan melintasi semak-benua itu.",
    ready: true,
  },
  "biomekanikaLompatanKanguru": {
    photo: { src: assetUrl(photo4), credit: "www.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · BIOMEKANIKA LOMPATAN KANGURU",
    note: "Studi otot dan tendon yang menjelaskan ketidakmampuan mundur kanguru secara anatomi.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "kanguruMerah",
  "bab-1": "ekorTripodKanguru",
  "bab-2": "pedalamanAustralia",
  "bab-3": "biomekanikaLompatanKanguru",
  "bab-4": "kanguruMerah",
  "vonis": "ekorTripodKanguru",
  "sesudahnya": "pedalamanAustralia"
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
