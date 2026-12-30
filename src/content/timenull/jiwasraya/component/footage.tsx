import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/heru-hidayat.jpg";
import photo2 from "../assets/photos/benny-tjokrosaputro.jpg";
import photo3 from "../assets/photos/hendrisman-rahim-dkk.jpg";
import photo4 from "../assets/photos/kantor-jiwasraya-jakarta.jpg";
import photo5 from "../assets/photos/pengadilan-tipikor-jakarta.jpg";
import photo6 from "../assets/photos/portofolio-saham-gorengan.jpg";
import photo7 from "../assets/photos/angka-kerugian-rp-16-8-t.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "heruHidayat": {
    photo: { src: assetUrl(photo1), credit: "mediaindonesia.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · HERU HIDAYAT",
    note: "Pengendali saham & manajer investasi di balik Jiwasraya.",
    ready: true,
  },
  "bennyTjokrosaputro": {
    photo: { src: assetUrl(photo2), credit: "www.forbes.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · BENNY TJOKROSAPUTRO",
    note: "Pengusaha asuransi/keuangan terkait penempatan dana.",
    ready: true,
  },
  "hendrismanRahimDkk": {
    photo: { src: assetUrl(photo3), credit: "www.medcom.id", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · HENDRISMAN RAHIM DKK.",
    note: "Direksi yang divonis belasan tahun dalam perkara terpisah.",
    ready: true,
  },
  "kantorJiwasrayaJakarta": {
    photo: { src: assetUrl(photo4), credit: "keuangan.kontan.co.id", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · KANTOR JIWASRAYA, JAKARTA",
    note: "BUMN asuransi tempat dana nasabah ditempatkan pada saham berisiko.",
    ready: true,
  },
  "pengadilanTipikorJakarta": {
    photo: { src: assetUrl(photo5), credit: "www.thejakartapost.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PENGADILAN TIPIKOR JAKARTA",
    note: "Tempat vonis seumur hidup dijatuhkan (2020).",
    ready: true,
  },
  "portofolioSahamGorengan": {
    photo: { src: assetUrl(photo6), credit: "commons.wikimedia.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PORTOFOLIO SAHAM GORENGAN",
    note: "Saham-saham kapitalisasi kecil yang dibeli besar-besaran dana Jiwasraya.",
    ready: true,
  },
  "angkaKerugianRp168T": {
    photo: { src: assetUrl(photo7), credit: "www.world-today-news.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · ANGKA KERUGIAN RP 16,8 T",
    note: "Taksiran kerugian negara oleh Kejagung & BPK.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "heruHidayat",
  "bab-1": "bennyTjokrosaputro",
  "bab-2": "hendrismanRahimDkk",
  "bab-3": "kantorJiwasrayaJakarta",
  "bab-4": "pengadilanTipikorJakarta",
  "vonis": "portofolioSahamGorengan",
  "sesudahnya": "angkaKerugianRp168T"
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
  return <TNFootagePlate {...rest} slug={c.slug} chapterId={chapterId ?? chapter.id} photo={pick.photo} label={pick.label} note={pick.note}
      filename={`src/content/timenull/${c.slug}/assets/${chapterId ?? chapter.id}.mp4`} />;
}
