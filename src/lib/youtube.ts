import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { isAbsolute, relative, resolve } from "node:path";
import { channelOf, getCaseBySlug, STATUS_LABEL, SUBGENRE_LABEL } from "./cases";

/** Folder output per channel di bawah out/ (folder dibuat pemilik proyek). */
export const CHANNEL_OUT_FOLDER: Record<string, string> = {
  timenull: "time-null",
  korex: "korex",
  excode: "excode",
};

export function videoRelPath(c: { slug: string; channel?: string }): string {
  const known = (c as { channel?: string }).channel ? c : getCaseBySlug(c.slug);
  const folder = CHANNEL_OUT_FOLDER[known ? channelOf(known as never) : "timenull"] ?? "time-null";
  return `out/${folder}/${c.slug}.mp4`;
}

export function legacyVideoRelPath(slug: string): string {
  return `out/youtube/${slug}.mp4`;
}

/** Path relatif berkas video yang benar-benar ada (path channel baru, lalu
 *  legacy out/youtube/ untuk render lama); null bila belum ter-render. */
export function findRenderedVideo(c: { slug: string; channel?: string }): string | null {
  const prio = [videoRelPath(c), legacyVideoRelPath(c.slug)];
  for (const rel of prio) {
    if (existsSync(resolve(process.cwd(), rel))) return rel;
  }
  return null;
}

export type YouTubePrivacy = "private" | "unlisted" | "public";

export interface UploadShortOptions {
  file?: string;
  slug?: string;
  title?: string;
  description?: string;
  tags?: string[];
  privacyStatus?: YouTubePrivacy;
  categoryId?: string;
  madeForKids?: boolean;
  publishAt?: string;
}

export interface UploadShortResult {
  videoId: string;
  url: string;
  title: string;
  privacyStatus: YouTubePrivacy;
  file: string;
  sizeBytes: number;
  publishAt?: string;
}

export class YouTubeError extends Error {
  code: string;
  status: number;

  constructor(message: string, code: string, status = 500) {
    super(message);
    this.name = "YouTubeError";
    this.code = code;
    this.status = status;
  }
}

interface GoogleClientConfig {
  clientId: string;
  clientSecret: string;
  authUri: string;
  tokenUri: string;
  redirectUris: string[];
}

interface StoredToken {
  refresh_token?: string;
  access_token?: string;
  expiry_date?: number;
  [key: string]: unknown;
}

const UPLOAD_SCOPE = "https://www.googleapis.com/auth/youtube.upload";
const FORCE_SSL_SCOPE = "https://www.googleapis.com/auth/youtube.force-ssl";
const OAUTH_SCOPE = `${UPLOAD_SCOPE} ${FORCE_SSL_SCOPE}`;
const DEFAULT_AUTH_URI = "https://accounts.google.com/o/oauth2/v2/auth";
const DEFAULT_TOKEN_URI = "https://oauth2.googleapis.com/token";
const CHUNK_SIZE = 8 * 1024 * 1024;

export function clientSecretPath(root = process.cwd()): string {
  const fromEnv = process.env.YOUTUBE_CLIENT_SECRET_FILE;
  if (fromEnv) {
    const p = isAbsolute(fromEnv) ? fromEnv : resolve(root, fromEnv);
    if (!existsSync(p)) throw new YouTubeError(`File secret tidak ditemukan: ${p}`, "CONFIG_MISSING", 500);
    return p;
  }
  const match = readdirSync(root).find((name) => /^client_secret_.*\.json$/i.test(name));
  if (!match) {
    throw new YouTubeError(
      "File client_secret_*.json tidak ditemukan di root proyek. Set YOUTUBE_CLIENT_SECRET_FILE bila disimpan di lokasi lain.",
      "CONFIG_MISSING",
      500,
    );
  }
  return resolve(root, match);
}

export function tokenFilePath(root = process.cwd()): string {
  const fromEnv = process.env.YOUTUBE_TOKEN_FILE;
  if (fromEnv) return isAbsolute(fromEnv) ? fromEnv : resolve(root, fromEnv);
  return resolve(root, ".youtube-token.json");
}

export function readGoogleClientConfig(root = process.cwd()): GoogleClientConfig {
  const envClientId = process.env.YOUTUBE_CLIENT_ID;
  const envClientSecret = process.env.YOUTUBE_CLIENT_SECRET;
  if (envClientId && envClientSecret) {
    return {
      clientId: envClientId,
      clientSecret: envClientSecret,
      authUri: DEFAULT_AUTH_URI,
      tokenUri: DEFAULT_TOKEN_URI,
      redirectUris: [],
    };
  }
  const path = clientSecretPath(root);
  let parsed: Record<string, unknown>;
  try {
    parsed = JSON.parse(readFileSync(path, "utf8")) as Record<string, unknown>;
  } catch {
    throw new YouTubeError("File secret JSON tidak bisa dibaca.", "CONFIG_INVALID", 500);
  }
  const raw = (parsed.installed ?? parsed.web) as Record<string, unknown> | undefined;
  if (!raw || typeof raw.client_id !== "string" || typeof raw.client_secret !== "string") {
    throw new YouTubeError("Struktur client secret tidak dikenali (butuh installed/web dengan client_id & client_secret).", "CONFIG_INVALID", 500);
  }
  return {
    clientId: raw.client_id,
    clientSecret: raw.client_secret,
    authUri: typeof raw.auth_uri === "string" ? raw.auth_uri : DEFAULT_AUTH_URI,
    tokenUri: typeof raw.token_uri === "string" ? raw.token_uri : DEFAULT_TOKEN_URI,
    redirectUris: Array.isArray(raw.redirect_uris) ? raw.redirect_uris.filter((v): v is string => typeof v === "string") : [],
  };
}

export function readStoredToken(root = process.cwd()): StoredToken {
  const path = tokenFilePath(root);
  if (!existsSync(path)) return {};
  try {
    return JSON.parse(readFileSync(path, "utf8")) as StoredToken;
  } catch {
    throw new YouTubeError("File token YouTube tidak bisa dibaca. Jalankan ulang `npm run youtube:auth`.", "TOKEN_INVALID", 401);
  }
}

export function saveStoredToken(token: StoredToken, root = process.cwd()): void {
  writeFileSync(tokenFilePath(root), `${JSON.stringify(token, null, 2)}\n`, { encoding: "utf8", mode: 0o600 });
}

export function hasYouTubeAuth(root = process.cwd()): boolean {
  if (process.env.YOUTUBE_REFRESH_TOKEN) return true;
  return Boolean(readStoredToken(root).refresh_token);
}

async function getAccessToken(root = process.cwd()): Promise<string> {
  const config = readGoogleClientConfig(root);
  const stored = readStoredToken(root);
  const refreshToken = process.env.YOUTUBE_REFRESH_TOKEN || stored.refresh_token;
  if (!refreshToken) {
    throw new YouTubeError("Belum terautentikasi ke YouTube. Jalankan `npm run youtube:auth` terlebih dahulu.", "AUTH_REQUIRED", 401);
  }
  if (!process.env.YOUTUBE_REFRESH_TOKEN && stored.access_token && stored.expiry_date && stored.expiry_date > Date.now() + 60_000) {
    return stored.access_token;
  }

  let res: Response;
  try {
    res = await fetch(config.tokenUri, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: config.clientId,
        client_secret: config.clientSecret,
        refresh_token: refreshToken,
        grant_type: "refresh_token",
      }),
    });
  } catch {
    throw new YouTubeError("Tidak bisa menghubungi server OAuth Google.", "NETWORK_ERROR", 502);
  }
  const data = (await res.json().catch(() => ({}))) as {
    access_token?: string;
    expires_in?: number;
    error?: string;
    error_description?: string;
    [key: string]: unknown;
  };
  if (!res.ok || !data.access_token) {
    throw new YouTubeError(
      `Refresh token YouTube ditolak (${data.error ?? res.status}). Jalankan ulang \`npm run youtube:auth\`.`,
      "AUTH_REQUIRED",
      401,
    );
  }
  if (!process.env.YOUTUBE_REFRESH_TOKEN && typeof data.expires_in === "number") {
    saveStoredToken({ ...stored, access_token: data.access_token, expiry_date: Date.now() + data.expires_in * 1000 }, root);
  }
  return data.access_token;
}

function clip(value: string, max: number): string {
  if (value.length <= max) return value;
  return `${value.slice(0, Math.max(0, max - 1)).trimEnd()}…`;
}

function withShortsHashtag(rawTitle: string): string {
  const clean = rawTitle.replace(/\s+/g, " ").trim();
  if (/#shorts\b/i.test(clean)) return clip(clean, 100);
  const suffix = " #Shorts";
  return `${clip(clean, 100 - suffix.length)}${suffix}`;
}

const MAX_TAG_TOTAL = 500;

function normalizeTag(raw: string): string {
  return raw
    .replace(/[<>]/g, "")
    .replace(/[#]+/g, "")
    .replace(/[,|]+/g, " ")
    .replace(/\s+/g, " ")
    .replace(/^[-–—:\s]+|[-–—:\s]+$/g, "")
    .trim();
}

function normalizeTags(tags: string[]): string[] {
  const out: string[] = [];
  const seen = new Set<string>();
  let total = 0;
  for (const raw of tags) {
    const tag = normalizeTag(raw);
    if (!tag || tag.length > 100) continue;
    const key = tag.toLowerCase();
    if (seen.has(key)) continue;
    const added = tag.length + 2 + (out.length ? 2 : 0);
    if (total + added > MAX_TAG_TOTAL) continue;
    out.push(tag);
    seen.add(key);
    total += added;
  }
  return out;
}

const SUBGENRE_TAGS: Record<string, string[]> = {
  pembunuhan: ["pembunuhan", "kasus pembunuhan", "pembunuhan sadis", "kejahatan", "hukum pidana"],
  "pembunuhan-berantai": ["pembunuhan berantai", "serial killer", "pembunuh berantai", "psikopat", "kriminal"],
  "drama-pengadilan": ["drama pengadilan", "persidangan", "pengadilan", "vonis", "hakim", "jaksa"],
  korupsi: ["korupsi", "suap", "gratifikasi", "pencucian uang", "uang negara", "KPK", "korupsi Indonesia"],
  penipuan: ["penipuan", "penipu", "investasi bodong", "ponzi", "pencucian uang", "tipu daya"],
  terorisme: ["terorisme", "teror", "bom", "teroris", "radikalisme", "jaringan teror"],
  "kejahatan-terorganisir": ["kejahatan terorganisir", "mafia", "kartel", "sindikat", "bandar", "organisasi kriminal"],
  penculikan: ["penculikan", "kidnapping", "sandera", "tebusan", "orang hilang"],
  "misteri-belum-terpecahkan": ["misteri", "belum terpecahkan", "unsolved", "misteri kriminal", "kasus dingin", "cold case", "tanpa tersangka"],
  "kecelakaan-kelalaian": ["kelalaian", "kecelakaan", "bencana", "kesalahan fatal", "pengabaian", "investigasi"],
  "kejahatan-siber": ["kejahatan siber", "hacker", "cybercrime", "peretasan", "data", "siber", "teknologi"],
};

const STATUS_TAGS: Record<string, string[]> = {
  "vonis-inkrah": ["vonis inkrah", "putusan tetap", "terpidana", "putusan pengadilan", "kasus selesai"],
  berjalan: ["proses hukum", "praduga tak bersalah", "sidang", "perkara berjalan"],
  "belum-terpecahkan": ["belum terpecahkan", "cold case", "misteri", "tanpa tersangka"],
  historis: ["sejarah", "arsip", "sejarah kriminal", "kasus lama"],
};

const FILLER_TAGS = [
  "Korex", "Kriminal", "True Crime", "True Crime Indonesia", "Telusur Kasus", "Kasus Kriminal",
  "Cerita Kriminal", "Dokumenter Kriminal", "Investigasi Kriminal", "Investigasi", "Kisah Nyata",
  "Kasus Nyata", "Kriminal Indonesia", "Hukum", "Pengadilan", "Vonis", "Pidana", "Kejahatan",
  "Cerita Nyata", "Dokumenter", "Fakta Kriminal", "Kisah Kriminal", "Kasus", "Hukum Pidana",
  "Berita Kriminal", "Indonesia", "Shorts", "YouTube Shorts", "Kasus Terkenal", "True Crime Story",
  "Cerita Investigasi", "Kriminalitas", "Peristiwa Kriminal", "Kronologi Kasus", "Fakta Kasus",
  "Misteri Kriminal", "Investigasi Kasus", "True Story", "Kisah Nyata Indonesia", "Viral",
];

function isStopTag(word: string): boolean {
  return /^(yang|dan|di|ke|dari|untuk|dengan|pada|dalam|itu|ini|saat|ketika|jadi|oleh|sebagai|setelah|sebelum|tanpa|bukan|adalah|tak|si|sang|para|seorang|kisah|kasus|malam|pagi|siang|sore|hari|the|of|and|in|to|a|an|on|for|with|from|by)$/i.test(word);
}

function buildCaseTags(c: NonNullable<ReturnType<typeof getCaseBySlug>>): string[] {
  const tags: string[] = [];
  const add = (...items: string[]) => tags.push(...items);
  const splitLabel = (label: string) => {
    const parts = label
      .replace(/\([^)]*\)/g, " ")
      .split(/\s*[\/&]\s*|\s+[-–—]\s+/)
      .map((s) => s.trim())
      .filter((s) => s.length >= 3);
    return [label, ...parts];
  };

  const titleMain = c.title.replace(/#shorts\b/gi, "").split(/\s+[—–]\s+|\s+-\s+|:\s+/)[0].trim();
  add(c.title, titleMain, c.subtitle, c.slug.replace(/-/g, " "));

  for (const match of c.title.matchAll(/\b[A-Z][a-z]+(?:\s+[A-Z][a-z]+){0,2}\b/g)) {
    if (!isStopTag(match[0])) add(match[0]);
  }

  const year = c.eraStart?.slice(0, 4);
  if (year) add(year, `Kasus ${year}`, `Kisah ${year}`);
  add(c.yearLabel);

  for (const person of c.cast.slice(0, 8)) {
    add(...splitLabel(person.label));
    if (person.wikiTitle) add(person.wikiTitle);
  }
  for (const place of c.places.slice(0, 6)) {
    add(...splitLabel(place.label));
    const segments = place.label.split(",").map((s) => s.trim()).filter((s) => s.length >= 3);
    add(...segments);
    if (place.wikiTitle) add(place.wikiTitle);
  }
  for (const item of c.evidence.slice(0, 5)) add(...splitLabel(item.label));

  const genre = SUBGENRE_LABEL[c.subGenre];
  add(genre, `Kasus ${genre}`, ...(SUBGENRE_TAGS[c.subGenre] ?? []));
  add(STATUS_LABEL[c.status], ...(STATUS_TAGS[c.status] ?? []));
  add(c.region);
  if (c.region === "Indonesia") add("Kasus Indonesia", "Hukum Indonesia", "Indonesia");
  else add("True Crime Internasional", "Kasus Dunia", "Internasional", "Luar Negeri");

  add("Korex", "Kriminal", "True Crime", "True Crime Indonesia", "Telusur Kasus", "Kasus Kriminal",
    "Cerita Kriminal", "Dokumenter Kriminal", "Investigasi Kriminal", "Kisah Nyata", "Kasus Nyata", "Kriminal Indonesia");

  add(...FILLER_TAGS);
  return normalizeTags(tags);
}

function resolveVideoFile(file: string | undefined, slug: string | undefined, root: string) {
  const relativeInput = file ?? (slug ? `out/${slug}.mp4` : "");
  if (!relativeInput) {
    throw new YouTubeError("Isi `file` (path MP4) atau `slug` konten.", "INVALID_INPUT", 400);
  }
  const outDir = resolve(root, "out");
  const abs = isAbsolute(relativeInput) ? resolve(relativeInput) : resolve(root, relativeInput);
  const relToOut = relative(outDir, abs);
  if (!relToOut || relToOut.startsWith("..") || isAbsolute(relToOut)) {
    throw new YouTubeError("Video harus berada di dalam folder out/ proyek.", "INVALID_INPUT", 400);
  }
  if (!/\.mp4$/i.test(abs)) {
    throw new YouTubeError("File video harus berekstensi .mp4.", "INVALID_INPUT", 400);
  }
  if (!existsSync(abs)) {
    const available = existsSync(outDir)
      ? readdirSync(outDir).filter((n) => /\.mp4$/i.test(n)).map((n) => `out/${n}`)
      : [];
    const hint = available.length ? ` Tersedia: ${available.join(", ")}.` : "";
    throw new YouTubeError(`File video tidak ditemukan: ${relativeInput}.${hint}`, "FILE_NOT_FOUND", 404);
  }
  const real = resolve(abs);
  const fileRel = relative(root, real).replace(/\\/g, "/");
  return { path: real, relative: fileRel };
}

export interface YouTubeVideoMetadata {
  title: string;
  description: string;
  tags: string[];
  categoryId: string;
  privacyStatus: YouTubePrivacy;
  madeForKids: boolean;
}

export function buildYouTubeMetadata(options: UploadShortOptions, fileRel: string): YouTubeVideoMetadata {
  const c = options.slug ? getCaseBySlug(options.slug) : undefined;
  if (options.slug && !c) {
    throw new YouTubeError(`Konten tidak ditemukan: ${options.slug}`, "INVALID_INPUT", 400);
  }
  const fallbackTitle = fileRel.split("/").pop()?.replace(/\.mp4$/i, "") ?? "KOREX Short";
  const title = withShortsHashtag(options.title ?? c?.title ?? fallbackTitle);

  let description = options.description;
  if (!description) {
    if (c) {
      const lines = [c.hook, "", c.summary, "", `Status: ${STATUS_LABEL[c.status]}`, "", "Sumber & riset:"];
      c.sources.slice(0, 8).forEach((s) => lines.push(`- ${s.label} (${s.publisher}): ${s.url}`));
      description = lines.join("\n");
    } else {
      description = title.replace(/\s*#Shorts\b/i, "").trim();
    }
  }
  description = description.trim();
  if (!/#shorts\b/i.test(description)) description = `${description}\n\n#Shorts`.trim();
  description = clip(description, 5000);

  const tags = normalizeTags(
    options.tags ?? (c ? buildCaseTags(c) : ["Korex", "Kriminal", "True Crime", "Telusur Kasus", "Kasus Kriminal", "Cerita Kriminal", ...FILLER_TAGS]),
  );
  const privacyStatus = options.privacyStatus ?? "private";
  if (!["private", "unlisted", "public"].includes(privacyStatus)) {
    throw new YouTubeError("privacyStatus harus private, unlisted, atau public.", "INVALID_INPUT", 400);
  }
  const categoryId = options.categoryId ?? "24";
  if (!/^\d+$/.test(categoryId)) {
    throw new YouTubeError("categoryId harus berupa angka ID kategori YouTube.", "INVALID_INPUT", 400);
  }
  const madeForKids = options.madeForKids === true;

  return {
    title,
    description,
    tags,
    categoryId,
    privacyStatus,
    madeForKids,
  };
}

export interface YouTubeVideoSnippet {
  title: string;
  description: string;
  tags?: string[];
  categoryId: string;
  defaultLanguage?: string;
  defaultAudioLanguage?: string;
}

export async function getVideoSnippet(videoId: string, root = process.cwd()): Promise<YouTubeVideoSnippet> {
  const accessToken = await getAccessToken(root);
  const res = await fetch(`https://www.googleapis.com/youtube/v3/videos?part=snippet&id=${encodeURIComponent(videoId)}`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) {
    throw new YouTubeError(`Gagal membaca metadata video ${videoId}: ${await readGoogleError(res)}`, "YOUTUBE_GET_FAILED", res.status);
  }
  const data = (await res.json().catch(() => ({}))) as { items?: Array<{ snippet?: YouTubeVideoSnippet }> };
  const snippet = data.items?.[0]?.snippet;
  if (!snippet) throw new YouTubeError(`Video ${videoId} tidak ditemukan atau tidak dapat diakses token ini.`, "NOT_FOUND", 404);
  return snippet;
}

export async function updateVideoTags(videoId: string, tags: string[], root = process.cwd()): Promise<{ videoId: string; tags: string[]; totalChars: number }> {
  const normalized = normalizeTags(tags);
  const snippet = await getVideoSnippet(videoId, root);
  const accessToken = await getAccessToken(root);
  const res = await fetch("https://www.googleapis.com/youtube/v3/videos?part=snippet", {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json; charset=UTF-8",
    },
    body: JSON.stringify({
      id: videoId,
      snippet: {
        title: snippet.title,
        description: snippet.description,
        tags: normalized,
        categoryId: snippet.categoryId,
        ...(snippet.defaultLanguage ? { defaultLanguage: snippet.defaultLanguage } : {}),
        ...(snippet.defaultAudioLanguage ? { defaultAudioLanguage: snippet.defaultAudioLanguage } : {}),
      },
    }),
  });
  if (!res.ok) {
    throw new YouTubeError(`Gagal memperbarui tag video ${videoId}: ${await readGoogleError(res)}`, "YOUTUBE_UPDATE_FAILED", res.status);
  }
  return { videoId, tags: normalized, totalChars: normalized.join(", ").length + 2 * normalized.length };
}

async function readGoogleError(res: Response): Promise<string> {
  try {
    const body = (await res.json()) as { error?: { message?: string } | string };
    if (typeof body.error === "string") return body.error;
    if (body.error?.message) return body.error.message;
  } catch {
    // ignore non-JSON error body
  }
  return `HTTP ${res.status}`;
}

export async function uploadShort(options: UploadShortOptions, root = process.cwd()): Promise<UploadShortResult> {
  if (!options || typeof options !== "object") {
    throw new YouTubeError("Body request harus berupa objek JSON.", "INVALID_INPUT", 400);
  }
  if (options.file !== undefined && typeof options.file !== "string") {
    throw new YouTubeError("`file` harus berupa string.", "INVALID_INPUT", 400);
  }
  if (options.slug !== undefined && typeof options.slug !== "string") {
    throw new YouTubeError("`slug` harus berupa string.", "INVALID_INPUT", 400);
  }
  if (options.tags !== undefined && (!Array.isArray(options.tags) || options.tags.some((t) => typeof t !== "string"))) {
    throw new YouTubeError("`tags` harus berupa array string.", "INVALID_INPUT", 400);
  }
  if (options.publishAt !== undefined && typeof options.publishAt !== "string") {
    throw new YouTubeError("`publishAt` harus berupa string ISO 8601.", "INVALID_INPUT", 400);
  }

  const video = resolveVideoFile(options.file?.trim(), options.slug?.trim(), root);
  const meta = buildYouTubeMetadata(options, video.relative);
  let publishAt: string | undefined;
  if (options.publishAt) {
    const parsed = new Date(options.publishAt);
    if (Number.isNaN(parsed.getTime())) {
      throw new YouTubeError("`publishAt` bukan tanggal ISO 8601 yang valid.", "INVALID_INPUT", 400);
    }
    if (parsed.getTime() <= Date.now() + 60_000) {
      throw new YouTubeError("`publishAt` harus minimal 1 menit di masa depan.", "INVALID_INPUT", 400);
    }
    if (meta.privacyStatus !== "private") {
      throw new YouTubeError("Video terjadwal harus memakai privacyStatus `private`; YouTube akan mempublikasikannya otomatis pada publishAt.", "INVALID_INPUT", 400);
    }
    publishAt = parsed.toISOString();
  }
  const accessToken = await getAccessToken(root);
  const videoBytes = readFileSync(video.path);
  if (!videoBytes.length) throw new YouTubeError("File video kosong.", "INVALID_INPUT", 400);

  const initRes = await fetch("https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json; charset=UTF-8",
      "X-Upload-Content-Length": String(videoBytes.length),
      "X-Upload-Content-Type": "video/mp4",
    },
    body: JSON.stringify({
      snippet: {
        title: meta.title,
        description: meta.description,
        tags: meta.tags,
        categoryId: meta.categoryId,
        defaultLanguage: "id",
        defaultAudioLanguage: "id",
      },
      status: {
        privacyStatus: meta.privacyStatus,
        selfDeclaredMadeForKids: meta.madeForKids,
        ...(publishAt ? { publishAt } : {}),
      },
    }),
  });
  if (!initRes.ok) {
    const detail = await readGoogleError(initRes);
    throw new YouTubeError(`YouTube menolak inisiasi upload (${initRes.status}): ${detail}`, "YOUTUBE_ERROR", initRes.status === 401 || initRes.status === 403 ? 401 : 502);
  }
  const uploadUrl = initRes.headers.get("location");
  if (!uploadUrl) throw new YouTubeError("YouTube tidak mengembalikan URL upload.", "YOUTUBE_ERROR", 502);

  let offset = 0;
  while (offset < videoBytes.length) {
    const end = Math.min(offset + CHUNK_SIZE, videoBytes.length);
    const chunk = new Uint8Array(videoBytes.subarray(offset, end));
    let putRes: Response;
    try {
      putRes = await fetch(uploadUrl, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "video/mp4",
          "Content-Range": `bytes ${offset}-${end - 1}/${videoBytes.length}`,
        },
        body: chunk as unknown as BodyInit,
      });
    } catch {
      throw new YouTubeError("Koneksi terputus saat mengunggah video ke YouTube.", "NETWORK_ERROR", 502);
    }

    if (putRes.status === 200 || putRes.status === 201) {
      const data = (await putRes.json().catch(() => ({}))) as { id?: string };
      if (!data.id) throw new YouTubeError("YouTube tidak mengembalikan video ID.", "YOUTUBE_ERROR", 502);
      return {
        videoId: data.id,
        url: `https://youtube.com/shorts/${data.id}`,
        title: meta.title,
        privacyStatus: meta.privacyStatus,
        file: video.relative,
        sizeBytes: videoBytes.length,
        ...(publishAt ? { publishAt } : {}),
      };
    }
    if (putRes.status === 308) {
      const range = putRes.headers.get("range");
      const match = range?.match(/bytes=0-(\d+)/i);
      offset = match ? Number(match[1]) + 1 : end;
      continue;
    }
    const detail = await readGoogleError(putRes);
    throw new YouTubeError(`Upload video gagal (${putRes.status}): ${detail}`, "YOUTUBE_ERROR", putRes.status === 401 || putRes.status === 403 ? 401 : 502);
  }
  throw new YouTubeError("Upload selesai tanpa respons video dari YouTube.", "YOUTUBE_ERROR", 502);
}

export { OAUTH_SCOPE, UPLOAD_SCOPE };
