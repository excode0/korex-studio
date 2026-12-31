import React from "react";
import { continueRender, delayRender } from "remotion";
import type { ContentKit } from "./component-types";
import type { CustomDiagramComponent } from "./diagram-types";
import { KEYPOINTS, KIT_CHANNEL } from "./kit-data";

export type CaseDiagramEntry = Record<string, CustomDiagramComponent>;

/**
 * REGISTRI KIT PER KONTEN — LAZY (digenerate ulang oleh engine.py mode register
 * dengan template yang sama; data sinkron di kit-data.ts via build-kit-data).
 *
 * Dulu file ini mengimpor statis CASE_KIT dari 540 konten sehingga bundle
 * awal preview memuat semua kit. Kini caseKitFor mengembalikan komponen
 * proxy yang memuat modul komponen slug bersangkutan secara dinamis
 * (delayRender menahan frame sampai siap — bekerja di Player web dan di
 * renderer headless). keyPoints tetap sinkron dari kit-data.ts.
 */
const kitPromises = new Map<string, Promise<ContentKit | undefined>>();
const kitObjects = new Map<string, ContentKit>();

function loadKit(slug: string): Promise<ContentKit | undefined> {
  const hit = kitPromises.get(slug);
  if (hit) return hit;
  const channel = KIT_CHANNEL[slug];
  const p = (async (): Promise<ContentKit | undefined> => {
    if (!channel) return undefined;
    try {
      const mod = (
        channel === "korex"
          ? await import(`./korex/${slug}/component`)
          : channel === "excode"
            ? await import(`./excode/${slug}/component`)
            : await import(`./timenull/${slug}/component`)
      ) as { CASE_KIT?: ContentKit };
      return mod.CASE_KIT;
    } catch {
      return undefined;
    }
  })();
  kitPromises.set(slug, p);
  return p;
}

type KitKind = "Narasi" | "Footage" | "Diagram";

function lazyKitComponent<K extends KitKind>(slug: string, kind: K): ContentKit[K] {
  const Comp = (props: Record<string, unknown>) => {
    const [Real, setReal] = React.useState<React.ComponentType<Record<string, unknown>> | null>(null);
    const [handle] = React.useState(() => delayRender(`Memuat kit ${slug}.${kind}`));
    React.useEffect(() => {
      let cancelled = false;
      loadKit(slug)
        .then((kit) => {
          if (cancelled) return;
          const RealComp = (kit?.[kind] ?? null) as React.ComponentType<Record<string, unknown>> | null;
          setReal(() => RealComp);
          continueRender(handle);
        })
        .catch(() => {
          if (!cancelled) continueRender(handle);
        });
      return () => {
        cancelled = true;
      };
    }, [slug, kind, handle]);
    if (!Real) return null;
    return React.createElement(Real, props);
  };
  Comp.displayName = `LazyKit(${slug}.${kind})`;
  return Comp as unknown as ContentKit[K];
}

export function caseKitFor(slug: string): ContentKit | undefined {
  if (!(slug in KIT_CHANNEL)) return undefined;
  const cached = kitObjects.get(slug);
  if (cached) return cached;
  const kit: ContentKit = {
    Diagram: lazyKitComponent(slug, "Diagram"),
    Narasi: lazyKitComponent(slug, "Narasi"),
    Footage: lazyKitComponent(slug, "Footage"),
    keyPoints: KEYPOINTS[slug],
  };
  kitObjects.set(slug, kit);
  return kit;
}

export function customDiagramFor(slug: string, chapterId: string): CustomDiagramComponent | undefined {
  void chapterId;
  return caseKitFor(slug)?.Diagram;
}
