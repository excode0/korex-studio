import { SpeechifyClient } from "@speechify/api";

/**
 * Modul tipis Speechify untuk voice over korex Story.
 *
 * Token dibaca dari EX_SPEECHIFY_TOKEN (fallback lama: SPEECHIFY_API_KEY).
 * Untuk generate seluruh konten sekaligus, pakai:
 *   npm run voice:generate
 * Script tersebut juga menyusun narasi + SSML per pack dari raw/.
 */
export type SynthesizeSpeechOptions = {
  /** teks polos atau SSML */
  input: string;
  voiceId?: string;
  model?: "simba-3.0" | "simba-3.2" | "simba-3.5";
  /** ISO 639-1 + ISO 3166-1, mis. "id-ID" */
  language?: string;
};

export type SynthesizedSpeech = {
  audio: Buffer;
  audioFormat: string;
  /** durasi audio dari speech marks Speechify (ms) */
  durationMs: number;
  billableCharacters: number;
};

export function createSpeechifyClient(): SpeechifyClient {
  const token = process.env.EX_SPEECHIFY_TOKEN ?? process.env.SPEECHIFY_API_KEY;
  if (!token) {
    throw new Error(
      "EX_SPEECHIFY_TOKEN belum diisi. Tambahkan token Speechify ke .env.",
    );
  }
  return new SpeechifyClient({ token });
}

export async function synthesizeSpeech(
  options: SynthesizeSpeechOptions,
): Promise<SynthesizedSpeech> {
  const client = createSpeechifyClient();
  const response = await client.audio.speech({
    input: options.input,
    voice_id: options.voiceId ?? "senja",
    model: options.model ?? "simba-3.5",
    language: options.language ?? "id-ID",
    audio_format: "mp3",
    output_format: "mp3_24000_128",
    options: {
      text_normalization: true,
      loudness_normalization: true,
    },
  });

  return {
    audio: Buffer.from(response.audio_data, "base64"),
    audioFormat: response.audio_format,
    durationMs: response.speech_marks.end_time,
    billableCharacters: response.billable_characters_count,
  };
}
