import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/gajah-afrika-penginfrasonik.jpg";
import photo2 from "../assets/photos/kaki-gajah-pendengar.png";
import photo3 from "../assets/photos/sabana-afrika-luas.jpg";
import photo4 from "../assets/photos/pengukuran-infrasonik-gajah.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "gajahAfrikaPenginfrasonik": {
    photo: { src: assetUrl(photo1), credit: "animalsadda.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · GAJAH AFRIKA PENGINFRASONIK",
    note: "Gajah sabana raksasa yang panggilan infrasonik tenggorokannya merambat bermil-mil melalui tanah sabana Afrika.",
    ready: true,
  },
  "kakiGajahPendengar": {
    photo: { src: assetUrl(photo2), credit: "ca.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KAKI GAJAH PENDENGAR",
    note: "Kaki gajah yang merasakan gelombang seismik panggilan infrasonik kawannya dari bermil-mil jauhnya di sabana.",
    ready: true,
  },
  "sabanaAfrikaLuas": {
    photo: { src: assetUrl(photo3), credit: "www.ifaw.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · SABANA AFRIKA LUAS",
    note: "Padang rumput luas tempat kawanan gajah berkomunikasi infrasonik melintasi jarak bermil-mil tanpa terlihat.",
    ready: true,
  },
  "pengukuranInfrasonikGajah": {
    photo: { src: assetUrl(photo4), credit: "ru.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PENGUKURAN INFRASONIK GAJAH",
    note: "Rekaman seismik dan akustik yang membuktikan rambatan panggilan infrasonik gajah melintasi sabana Afrika yang luas.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "gajahAfrikaPenginfrasonik",
  "bab-1": "kakiGajahPendengar",
  "bab-2": "sabanaAfrikaLuas",
  "bab-3": "pengukuranInfrasonikGajah",
  "bab-4": "gajahAfrikaPenginfrasonik",
  "vonis": "kakiGajahPendengar",
  "sesudahnya": "sabanaAfrikaLuas"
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
