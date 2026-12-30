/**
 * PUSTAKA KOMPONEN ILUSTRASI UMUM (general components).
 * Semua komponen menerima koordinat, skala, rotasi, flip, opacity, dan nilai animasi
 * eksplisit (0..1 / fase) sehingga bisa dikombinasikan bebas di dalam adegan.
 * Komponen khusus satu konten tinggal di folder kontennya
 * (src/content/{kategori}/{id-konten}/adegan-*.tsx).
 */
import { TOKENS } from "../tokens";

export { Figure, type FigureProps, type FigurePose, type FigureVariant } from "./figure-default";
export { Pistol, MuzzleFlash, muzzlePulse, type PistolProps } from "./pistol";
export { Stamp, type StampProps } from "./stamp";
export { SpeechBubble, type SpeechBubbleProps, type BubbleTail } from "./speech-bubble";
export { CarSedan, type CarSedanProps } from "./car-sedan";
export { HouseExterior, type HouseExteriorProps } from "./house-exterior";
export { RoomInterior, type RoomInteriorProps } from "./room-interior";
export { Gavel, gavelSwing, type GavelProps } from "./gavel";
export { CctvMonitor, recBlink, glitchBurst, type CctvMonitorProps } from "./cctv-monitor";
export { Candle, type CandleProps } from "./candle";
export { ExhibitCard, type ExhibitCardProps } from "./exhibit-card";
export { StageShell, type StageShellProps } from "./stage-shell";
export {
  seg, lerp, clamp01, spike, ART_FONT, MONO_FONT,
  type SceneAnim, type Placement,
} from "./shared";
export { TOKENS };

/* Alias warna token untuk kenyamanan adegan (nilai tetap dari TOKENS). */
export const INK = TOKENS.color.ink;
export const INK_DEEP = TOKENS.color.inkDeep;
export const INK_STAGE = TOKENS.color.inkStage;
export const INK_BLACK = TOKENS.color.black;
export const PANEL = TOKENS.color.panel;
export const PANEL2 = TOKENS.color.panel2;
export const SURFACE = TOKENS.color.surface;
export const SURFACE_DEEP = TOKENS.color.slateDeep;
export const SURFACE_MID = TOKENS.color.slateMid;
export const LINE = TOKENS.color.line;
export const LINE_SOFT = TOKENS.color.lineDark;
export const PAPER = TOKENS.color.paper;
export const IVORY = TOKENS.color.ivory;
export const FOG = TOKENS.color.fog;
export const SLATE = TOKENS.color.slate;
export const BRASS = TOKENS.color.brass;
export const EVIDENCE = TOKENS.color.evidence;
export const ICE = TOKENS.color.ice;
export const GLASS = TOKENS.color.glass;
export const TEAL = TOKENS.color.teal;
export const FLASH = TOKENS.color.flash;
export const FLAME = TOKENS.color.flame;
export const CRIMSON = TOKENS.color.crimson;
export const CRIMSON_DEEP = TOKENS.color.crimsonDeep;
export const CRIMSON_INK = TOKENS.color.crimsonInk;
