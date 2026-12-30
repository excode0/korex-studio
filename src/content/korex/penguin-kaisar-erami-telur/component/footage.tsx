import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/penguin-kaisar-jantan.jpg";
import photo2 from "../assets/photos/telur-di-atas-kaki.jpg";
import photo3 from "../assets/photos/pantai-antarktika-musim-dingin.jpg";
import photo4 from "../assets/photos/koloni-penguin-kaisar.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "penguinKaisarJantan": {
    photo: { src: assetUrl(photo1), credit: "en.wikipedia.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PENGUIN KAISAR JANTAN",
    note: "Jantan pengemban telur di atas kaki selama dua bulan musim dingin Antarktika tanpa makan apapun.",
    ready: true,
  },
  "telurDiAtasKaki": {
    photo: { src: assetUrl(photo2), credit: "www.behance.net", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · TELUR DI ATAS KAKI",
    note: "Telur tunggal betina yang disimpan jantan di kantung hangat di atas kakinya sepanjang pengeraman.",
    ready: true,
  },
  "pantaiAntarktikaMusimDingin": {
    photo: { src: assetUrl(photo3), credit: "uk.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PANTAI ANTARKTIKA MUSIM DINGIN",
    note: "Kawasan es laut tempat koloni penguin kaisar berkembang biak di tengah kegelapan polar.",
    ready: true,
  },
  "koloniPenguinKaisar": {
    photo: { src: assetUrl(photo4), credit: "www.antarctica.gov.au", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · KOLONI PENGUIN KAISAR",
    note: "Kelompok pembiakan musim dingin yang dikawal peneliti Antarktika bertahun-tahun lamanya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "penguinKaisarJantan",
  "bab-1": "telurDiAtasKaki",
  "bab-2": "pantaiAntarktikaMusimDingin",
  "bab-3": "koloniPenguinKaisar",
  "bab-4": "penguinKaisarJantan",
  "vonis": "telurDiAtasKaki",
  "sesudahnya": "pantaiAntarktikaMusimDingin"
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
