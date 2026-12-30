import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/sekresi-kemerahan-kuda-nil.jpg";
import photo2 from "../assets/photos/tabir-surya-afrika-kuda-nil.jpg";
import photo3 from "../assets/photos/sungai-dan-danau-afrika.jpg";
import photo4 from "../assets/photos/pigmen-hipposudorik-kuda-nil.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "sekresiKemerahanKudaNil": {
    photo: { src: assetUrl(photo1), credit: "www.philadelphiazoo.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SEKRESI KEMERAHAN KUDA NIL",
    note: "Cairan merah muda berminyak dari kelenjar kulit kuda nil berfungsi tabir surya dan antibiotik alaminya.",
    ready: true,
  },
  "tabirSuryaAfrikaKudaNil": {
    photo: { src: assetUrl(photo2), credit: "nl.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · TABIR SURYA AFRIKA KUDA NIL",
    note: "Perlindungan kulit kuda nil dari Matahari terik oleh pigmen merah muda sekresi kelenjar kulitnya sendiri.",
    ready: true,
  },
  "sungaiDanDanauAfrika": {
    photo: { src: assetUrl(photo3), credit: "ru.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · SUNGAI DAN DANAU AFRIKA",
    note: "Perairan Afrika tempat kuda nil menghabiskan siang terendam dan berjemur di tepinya setiap hari.",
    ready: true,
  },
  "pigmenHipposudorikKudaNil": {
    photo: { src: assetUrl(photo4), credit: "en.wikipedia.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PIGMEN HIPPOSUDORIK KUDA NIL",
    note: "Penelitian fisiologi yang mengidentifikasi pigmen merah muda sekresi kulit kuda nil sebagai antibakteri tabir surya alaminya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "sekresiKemerahanKudaNil",
  "bab-1": "tabirSuryaAfrikaKudaNil",
  "bab-2": "sungaiDanDanauAfrika",
  "bab-3": "pigmenHipposudorikKudaNil",
  "bab-4": "sekresiKemerahanKudaNil",
  "vonis": "tabirSuryaAfrikaKudaNil",
  "sesudahnya": "sungaiDanDanauAfrika"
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
