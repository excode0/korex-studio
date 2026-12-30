import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/kode-totp-authenticator.webp";
import photo2 from "../assets/photos/kata-sandi-bocor.png";
import photo3 from "../assets/photos/layar-masuk-akun.jpg";
import photo4 from "../assets/photos/panduan-2fa-nist.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "kodeTotpAuthenticator": {
    photo: { src: assetUrl(photo1), credit: "doubleoctopus.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KODE TOTP AUTHENTICATOR",
    note: "Kode enam digit berganti tiap 30 detik dari aplikasi authenticator di ponsel pengguna.",
    ready: true,
  },
  "kataSandiBocor": {
    photo: { src: assetUrl(photo2), credit: "dzone.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KATA SANDI BOCOR",
    note: "Kata sandi yang dicuri dari kebocoran basis data dan tidak lagi cukup membuka akun sendirian.",
    ready: true,
  },
  "layarMasukAkun": {
    photo: { src: assetUrl(photo3), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · LAYAR MASUK AKUN",
    note: "Tempat pengguna diminta bukti kedua setelah memasukkan kata sandinya dengan benar.",
    ready: true,
  },
  "panduan2faNist": {
    photo: { src: assetUrl(photo4), credit: "www.commandprompt.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PANDUAN 2FA NIST",
    note: "Rekomendasi autentikasi resmi yang menilai kekuatan tiap jenis faktor bukti.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "kodeTotpAuthenticator",
  "bab-1": "kataSandiBocor",
  "bab-2": "layarMasukAkun",
  "bab-3": "panduan2faNist",
  "bab-4": "kodeTotpAuthenticator",
  "vonis": "kataSandiBocor",
  "sesudahnya": "layarMasukAkun"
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
