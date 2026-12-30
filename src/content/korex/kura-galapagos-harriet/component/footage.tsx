import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/harriet-kura-galapagos-australia.jpg";
import photo2 from "../assets/photos/kura-galapagos-raksasa.jpg";
import photo3 from "../assets/photos/kepulauan-galapagos-ekuador.jpg";
import photo4 from "../assets/photos/catatan-umur-harriet-australia.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "harrietKuraGalapagosAustralia": {
    photo: { src: assetUrl(photo1), credit: "en-academic.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · HARRIET KURA GALAPAGOS AUSTRALIA",
    note: "Kura raksasa Galapagos berusia sekitar 182 tahun yang hidup di kebun binatang Australia hingga wafatnya pada 2006 sebagai ikon konservasinya.",
    ready: true,
  },
  "kuraGalapagosRaksasa": {
    photo: { src: assetUrl(photo2), credit: "www.nationalgeographic.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KURA GALAPAGOS RAKSASA",
    note: "Reptil darat terbesar yang masih hidup dari pulau Galapagos berumur lebih dari seratus tahun beratnya ratusan kilogram itu.",
    ready: true,
  },
  "kepulauanGalapagosEkuador": {
    photo: { src: assetUrl(photo3), credit: "www.celebritycruises.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · KEPULAUAN GALAPAGOS EKUADOR",
    note: "Kepulauan vulkanik habitat asli kura-kura raksasa Galapagos berumur panjang yang kini dilindungi taman nasionalnya itu.",
    ready: true,
  },
  "catatanUmurHarrietAustralia": {
    photo: { src: assetUrl(photo4), credit: "alchetron.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · CATATAN UMUR HARRIET AUSTRALIA",
    note: "Dokumentasi kebun binatang Australia atas kehidupan Harriet sekitar seratus delapan puluh tahun hingga wafatnya 2006 itu.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "harrietKuraGalapagosAustralia",
  "bab-1": "kuraGalapagosRaksasa",
  "bab-2": "kepulauanGalapagosEkuador",
  "bab-3": "catatanUmurHarrietAustralia",
  "bab-4": "harrietKuraGalapagosAustralia",
  "vonis": "kuraGalapagosRaksasa",
  "sesudahnya": "kepulauanGalapagosEkuador"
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
