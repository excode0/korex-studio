import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

/**
 * Komposisi komponen konten ini: ilustrasi SVG khas + narasi + footage.
 * Registry premium mengambil kit ini lewat component/index.ts.
 */
export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
};
