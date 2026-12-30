/** Kontrak bersama komponen ilustrasi korex.
 *  Setiap komponen menerima koordinat (x, y), skala, rotasi, flip, opacity,
 *  dan nilai animasi eksplisit (0..1 / fase) dari adegan induk. Tidak ada
 *  komponen yang membaca useCurrentFrame sendiri — animasi tetap deterministik. */

export interface SceneAnim {
  /** Progres narasi bab 0..1 (berbobot kata). */
  p: number;
  /** Frame lokal bab — untuk loop halus. */
  f: number;
}

export interface Placement {
  x?: number;
  y?: number;
  scale?: number;
  rotate?: number;
  flip?: boolean;
  opacity?: number;
}

export type Easing = (p: number, a: number, b: number) => number;

/** Interpolasi halus 0..1 di antara a..b (smoothstep). */
export const seg = (p: number, a: number, b: number): number => {
  const t = Math.min(1, Math.max(0, (p - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

export const clamp01 = (v: number): number => Math.min(1, Math.max(0, v));

/** Denyut tajam periodik 0..1 (untuk kilatan kamera / tembakan). */
export const spike = (f: number, speed: number, phase = 0): number =>
  Math.pow(Math.max(0, Math.sin(f * speed + phase)), 10);

export const ART_FONT = 'Manrope, "Arial Narrow", sans-serif';
export const MONO_FONT = '"IBM Plex Mono", monospace';
