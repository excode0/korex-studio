import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/mflusiva-mrna-1010.jpg";
import photo2 from "../assets/photos/uji-nejm-50-ribu-peserta.jpg";
import photo3 from "../assets/photos/fda-amerika-serikat.png";
import photo4 from "../assets/photos/efektivitas-relatif-26-6.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "mflusivaMrna1010": {
    photo: { src: assetUrl(photo1), credit: "oncodaily.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · MFLUSIVA (MRNA-1010)",
    note: "Vaksin flu mRNA pertama yang disetujui FDA pada Agustus 2026.",
    ready: true,
  },
  "ujiNejm50RibuPeserta": {
    photo: { src: assetUrl(photo2), credit: "www.news-medical.net", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · UJI NEJM ±50 RIBU PESERTA",
    note: "Uji coba double-blind di balik klaim efektivitas relatif 26,6%.",
    ready: true,
  },
  "fdaAmerikaSerikat": {
    photo: { src: assetUrl(photo3), credit: "www.fda.gov.ph", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · FDA, AMERIKA SERIKAT",
    note: "Badan pengawas yang menyetujui vaksin flu mRNA pertama pada 2026.",
    ready: true,
  },
  "efektivitasRelatif266": {
    photo: { src: assetUrl(photo4), credit: "www.thailandmedical.news", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · EFEKTIVITAS RELATIF 26,6%",
    note: "Hasil uji yang melaporkan keunggulan atas vaksin flu biasa pada uji coba besar.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "mflusivaMrna1010",
  "bab-1": "ujiNejm50RibuPeserta",
  "bab-2": "fdaAmerikaSerikat",
  "bab-3": "efektivitasRelatif266",
  "bab-4": "mflusivaMrna1010",
  "vonis": "ujiNejm50RibuPeserta",
  "sesudahnya": "fdaAmerikaSerikat"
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
