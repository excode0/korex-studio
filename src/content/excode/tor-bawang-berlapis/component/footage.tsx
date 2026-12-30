import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/tiga-relay-tor.png";
import photo2 from "../assets/photos/rilis-publik-2004.png";
import photo3 from "../assets/photos/jaringan-relay-sukarelawan-global.jpg";
import photo4 from "../assets/photos/enkripsi-berlapis-bawang.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "tigaRelayTor": {
    photo: { src: assetUrl(photo1), credit: "www.wordfence.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · TIGA RELAY TOR",
    note: "Entry, middle, dan exit guard yang masing-masing mengupas satu lapis enkripsi.",
    ready: true,
  },
  "rilisPublik2004": {
    photo: { src: assetUrl(photo2), credit: "www.zenarmor.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · RILIS PUBLIK 2004",
    note: "Perangkat lunak Tor diluncurkan untuk publik oleh proyek Tor.",
    ready: true,
  },
  "jaringanRelaySukarelawanGlobal": {
    photo: { src: assetUrl(photo3), credit: "gate.ac", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · JARINGAN RELAY SUKARELAWAN GLOBAL",
    note: "Infrastruktur tersebar yang mengantar lalu lintas Tor lapis demi lapis.",
    ready: true,
  },
  "enkripsiBerlapisBawang": {
    photo: { src: assetUrl(photo4), credit: "windscribe.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · ENKRIPSI BERLAPIS BAWANG",
    note: "Pembungkusan pesan dalam lapisan yang dikupas satu per satu oleh tiap relay.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "tigaRelayTor",
  "bab-1": "rilisPublik2004",
  "bab-2": "jaringanRelaySukarelawanGlobal",
  "bab-3": "enkripsiBerlapisBawang",
  "bab-4": "tigaRelayTor",
  "vonis": "rilisPublik2004",
  "sesudahnya": "jaringanRelaySukarelawanGlobal"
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
