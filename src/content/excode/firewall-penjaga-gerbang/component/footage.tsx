import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/firewall-stateful.png";
import photo2 from "../assets/photos/aturan-default-deny.png";
import photo3 from "../assets/photos/perbatasan-jaringan.jpg";
import photo4 from "../assets/photos/daftar-aturan-allow-deny.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "firewallStateful": {
    photo: { src: assetUrl(photo1), credit: "blog.skillfactory.ru", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · FIREWALL STATEFUL",
    note: "Firewall yang melacak status koneksi sehingga balasan koneksi sah boleh lewat.",
    ready: true,
  },
  "aturanDefaultDeny": {
    photo: { src: assetUrl(photo2), credit: "www.paloaltonetworks.com.au", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · ATURAN DEFAULT-DENY",
    note: "Prinsip menolak semua yang tidak diizinkan eksplisit daftar aturan.",
    ready: true,
  },
  "perbatasanJaringan": {
    photo: { src: assetUrl(photo3), credit: "ms.codes", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PERBATASAN JARINGAN",
    note: "Garis tempat firewall memutuskan nasib setiap paket yang lewat.",
    ready: true,
  },
  "daftarAturanAllowDeny": {
    photo: { src: assetUrl(photo4), credit: "www.zenarmor.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · DAFTAR ATURAN ALLOW/DENY",
    note: "Kebijakan tertulis yang menjadi undang-undang lalu lintas jaringan.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "firewallStateful",
  "bab-1": "aturanDefaultDeny",
  "bab-2": "perbatasanJaringan",
  "bab-3": "daftarAturanAllowDeny",
  "bab-4": "firewallStateful",
  "vonis": "aturanDefaultDeny",
  "sesudahnya": "perbatasanJaringan"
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
