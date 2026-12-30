import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/profil-autofill-tersimpan.png";
import photo2 from "../assets/photos/gerbang-biometrik-kartu.jpg";
import photo3 from "../assets/photos/halaman-checkout-web.jpg";
import photo4 from "../assets/photos/pengaturan-profil-autofill.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "profilAutofillTersimpan": {
    photo: { src: assetUrl(photo1), credit: "techterms.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PROFIL AUTOFILL TERSIMPAN",
    note: "Data nama, alamat, dan kontak pengguna yang disimpan terenkripsi di perangkat untuk melengkapi formulir.",
    ready: true,
  },
  "gerbangBiometrikKartu": {
    photo: { src: assetUrl(photo2), credit: "sydneycbd.repair", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · GERBANG BIOMETRIK KARTU",
    note: "Sidik jari atau wajah yang menjaga kartu pembayaran tersimpan sebelum autofill dijalankan.",
    ready: true,
  },
  "halamanCheckoutWeb": {
    photo: { src: assetUrl(photo3), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · HALAMAN CHECKOUT WEB",
    note: "Formulir e-commerce tempat autofill paling dramatis memangkas waktu pengisian belanja online.",
    ready: true,
  },
  "pengaturanProfilAutofill": {
    photo: { src: assetUrl(photo4), credit: "citizenside.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PENGATURAN PROFIL AUTOFILL",
    note: "Panel peramban tempat data formulir tersimpan ditinjau, diubah, dan dihapus penggunanya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "profilAutofillTersimpan",
  "bab-1": "gerbangBiometrikKartu",
  "bab-2": "halamanCheckoutWeb",
  "bab-3": "pengaturanProfilAutofill",
  "bab-4": "profilAutofillTersimpan",
  "vonis": "gerbangBiometrikKartu",
  "sesudahnya": "halamanCheckoutWeb"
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
  return <EXFootagePlate {...rest} slug={c.slug} chapterId={chapterId ?? chapter.id} photo={pick.photo} label={pick.label} note={pick.note}
      placeholder={pick.ready === false}
      filename={`src/content/excode/${c.slug}/assets/${chapterId ?? chapter.id}.mp4`} />;
}
