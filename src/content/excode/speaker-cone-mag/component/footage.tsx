import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/voice-coil-speaker.webp";
import photo2 from "../assets/photos/kerucut-kertas-speaker.jpg";
import photo3 from "../assets/photos/loudspeaker-rumah-dan-panggung.jpg";
import photo4 from "../assets/photos/medan-magnet-permanen-speaker.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "voiceCoilSpeaker": {
    photo: { src: assetUrl(photo1), credit: "feyonspeaker.en.made-in-china.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · VOICE COIL SPEAKER",
    note: "Kumparan kawat tembaga bergerak di celah magnet yang mengubah arus audio menjadi gerak maju mundur kerucut speakernya.",
    ready: true,
  },
  "kerucutKertasSpeaker": {
    photo: { src: assetUrl(photo2), credit: "au.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KERUCUT KERTAS SPEAKER",
    note: "Membran kerucut ringan penghasil gelombang bunyi yang digerakkan voice coil maju mundur mengikuti sinyal audionya.",
    ready: true,
  },
  "loudspeakerRumahDanPanggung": {
    photo: { src: assetUrl(photo3), credit: "zy-export.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · LOUDSPEAKER RUMAH DAN PANGGUNG",
    note: "Perangkat audio yang kerucut dan voice coilnya mengubah sinyal listrik menjadi musik yang didengar setiap hari.",
    ready: true,
  },
  "medanMagnetPermanenSpeaker": {
    photo: { src: assetUrl(photo4), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · MEDAN MAGNET PERMANEN SPEAKER",
    note: "Magnet ring kuat di belakang kerucut yang celah magnetnya menjadi lintasan voice coil bergerak maju mundurnya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "voiceCoilSpeaker",
  "bab-1": "kerucutKertasSpeaker",
  "bab-2": "loudspeakerRumahDanPanggung",
  "bab-3": "medanMagnetPermanenSpeaker",
  "bab-4": "voiceCoilSpeaker",
  "vonis": "kerucutKertasSpeaker",
  "sesudahnya": "loudspeakerRumahDanPanggung"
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
