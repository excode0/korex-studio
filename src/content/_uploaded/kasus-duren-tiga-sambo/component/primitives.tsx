import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import footageRegistry from "../../../../lib/footage-registry.json";
import { CoverVideo } from "../../../../remotion/premium/primitives";
import { captionChunks, type Chapter } from "../../../../lib/story";
import { chunkIndexAt, chunkStarts } from "../../../../lib/timing";
import { COLOR, FONT, SAFE } from "./tokens";
import type { PhotoAsset } from "./footage";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const SLUG = "kasus-duren-tiga-sambo";

export function lineStarts(lines: string[], dur: number): number[] {
  const starts = chunkStarts(lines, dur);
  let acc = 0;
  return lines.map((line) => {
    const s = starts[acc] ?? 0;
    acc += captionChunks([line]).length;
    return s;
  });
}

export function atWord(starts: number[], lines: string[], re: RegExp): number {
  const chunks = captionChunks(lines);
  let i = chunks.findIndex((t) => re.test(t));
  // frasa bisa terpotong batas chunk caption: cari juga di dua chunk berurutan
  if (i < 0) {
    for (let j = 0; j < chunks.length - 1; j++) {
      if (re.test(`${chunks[j]} ${chunks[j + 1]}`)) {
        i = j;
        break;
      }
    }
  }
  return i >= 0 ? (starts[i] ?? 0) : 0;
}

export function Board({
  children,
  tone = "ink",
}: {
  children: React.ReactNode;
  tone?: "ink" | "deep";
}) {
  const raw = React.useId();
  const gid = "grid" + raw.replace(/[^a-zA-Z0-9]/g, "");
  return (
    <AbsoluteFill
      style={{
        background: tone === "deep" ? COLOR.inkDeep : COLOR.ink,
        overflow: "hidden",
      }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1080 1920"
        preserveAspectRatio="none"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <pattern
            id={gid}
            width="72"
            height="72"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M72 0H0V72"
              fill="none"
              stroke="rgba(244,240,232,0.045)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill={`url(#${gid})`} />
        {/* garis kontur tipis dekoratif */}
        <g fill="none" stroke="rgba(244,240,232,0.055)" strokeWidth="1">
          <circle cx="1080" cy="0" r="420" />
          <circle cx="1080" cy="0" r="470" strokeDasharray="2 9" />
          <circle cx="0" cy="1920" r="360" />
          <circle cx="0" cy="1920" r="405" strokeDasharray="2 9" />
          <path
            d="M0 280 H1080 M0 1640 H1080"
            strokeDasharray="1 11"
            strokeOpacity="0.7"
          />
        </g>
        {/* tanda sudut dan tick tepi */}
        <g fill="none" stroke="rgba(244,240,232,0.28)" strokeWidth="1.4">
          <path d="M24 58 V24 H58" />
          <path d="M1022 24 H1056 V58" />
          <path d="M24 1862 V1896 H58" />
          <path d="M1022 1896 H1056 V1862" />
        </g>
        <g stroke="rgba(244,240,232,0.22)" strokeWidth="1.2">
          <path d="M1048 180 H1062 M1052 340 H1062 M1048 1500 H1062 M1052 1780 H1062" />
        </g>
      </svg>
      {/* <div style={{ position: "absolute", inset: 0, boxShadow: "inset 0 0 280px 90px rgba(0,0,0,0.82)" }} />
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 8, background: COLOR.crimson, opacity: 0.85 }} />
      <div style={{ position: "absolute", left: 8, top: 0, bottom: 0, width: 2, background: COLOR.gold, opacity: 0.28 }} /> */}
      {children}
    </AbsoluteFill>
  );
}

export function Progress({
  index,
  total,
  dur,
}: {
  index: number;
  total: number;
  dur: number;
}) {
  const frame = useCurrentFrame();
  const p = (index + frame / Math.max(1, dur)) / Math.max(1, total);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 0,
        height: 5,
        background: "rgba(244,240,232,0.12)",
        zIndex: 50,
      }}
    >
      <div
        style={{
          width: `${Math.min(100, Math.max(0, p * 100))}%`,
          height: "100%",
          background: COLOR.gold,
        }}
      />
    </div>
  );
}

export function Meta({
  left,
  right,
  sub,
}: {
  left: string;
  right: string;
  sub?: string;
}) {
  return (
    <div
      style={{
        position: "absolute",
        top: SAFE.top,
        left: SAFE.left,
        right: SAFE.right,
        zIndex: 40,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        fontFamily: FONT.mono,
        fontSize: 17,
        letterSpacing: "0.16em",
        color: COLOR.slate,
      }}
    >
      <div>{left}</div>
      <div style={{ textAlign: "right" }}>
        <div style={{ color: COLOR.gold }}>{right}</div>
        {sub ? (
          <div style={{ marginTop: 7, fontSize: 13, color: COLOR.slate }}>
            {sub}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function Kicker({
  children,
  color = COLOR.gold,
  y = 186,
}: {
  children: React.ReactNode;
  color?: string;
  y?: number;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        top: y,
        zIndex: 22,
        display: "flex",
        alignItems: "center",
        gap: 12,
        fontFamily: FONT.mono,
        fontWeight: 700,
        fontSize: 18,
        letterSpacing: "0.24em",
        color,
      }}
    >
      <span
        style={{
          width: 10,
          height: 10,
          background: color,
          display: "inline-block",
        }}
      />
      {children}
    </div>
  );
}

export function Headline({
  children,
  size = 76,
  y = 226,
  maxWidth = 900,
  delay = 8,
  color = COLOR.ivory,
}: {
  children: React.ReactNode;
  size?: number;
  y?: number;
  maxWidth?: number;
  delay?: number;
  color?: string;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 24, stiffness: 110 },
  });
  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        top: y,
        maxWidth,
        zIndex: 22,
        fontFamily: FONT.serif,
        fontSize: size,
        lineHeight: 1.03,
        color,
        opacity: Math.min(1, p),
        transform: `translateY(${(1 - Math.min(1, p)) * 22}px)`,
      }}
    >
      {children}
    </div>
  );
}

export function PhotoPlate({
  photo,
  x = SAFE.left,
  y = 430,
  w = SAFE.width,
  h = 560,
  delay = 10,
  zoomTo = 1.06,
  label,
  note,
  footageChapterId,
  children,
}: {
  photo: PhotoAsset;
  x?: number;
  y?: number;
  w?: number;
  h?: number;
  delay?: number;
  zoomTo?: number;
  label?: string;
  note?: string;
  footageChapterId?: string;
  children?: React.ReactNode;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 26, stiffness: 110 },
  });
  const s = interpolate(frame, [delay, delay + 900], [1.0, zoomTo], clamp);
  const footageFile = footageChapterId ? ((footageRegistry as Record<string, Record<string, string | null>>)[SLUG]?.[footageChapterId] ?? null) : null;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        height: h,
        zIndex: 14,
        background: COLOR.panel,
        border: "1px solid rgba(244,240,232,0.24)",
        boxShadow: "0 26px 70px rgba(0,0,0,0.55)",
        opacity: Math.min(1, p),
        transform: `translateY(${(1 - Math.min(1, p)) * 18}px)`,
        padding: 12,
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          overflow: "hidden",
          background: COLOR.black,
        }}
      >
        {footageFile ? (
          <CoverVideo src={staticFile(footageFile)} innerW={w - 24} innerH={h - 24} />
        ) : (
        <Img
          src={staticFile(photo.src)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: photo.position ?? "center",
            transform: `scale(${s})`,
            filter:
              "grayscale(0.38) contrast(1.08) brightness(0.82) saturate(0.82)",
          }}
        />
        )}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(10,13,18,0.16)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            boxShadow: "inset 0 0 130px 28px rgba(0,0,0,0.46)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 10,
            top: 10,
            width: 22,
            height: 22,
            borderTop: `2px solid ${COLOR.gold}`,
            borderLeft: `2px solid ${COLOR.gold}`,
            opacity: 0.7,
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 10,
            top: 10,
            width: 22,
            height: 22,
            borderTop: `2px solid ${COLOR.gold}`,
            borderRight: `2px solid ${COLOR.gold}`,
            opacity: 0.7,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 10,
            bottom: 10,
            width: 22,
            height: 22,
            borderBottom: `2px solid ${COLOR.gold}`,
            borderLeft: `2px solid ${COLOR.gold}`,
            opacity: 0.7,
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 10,
            bottom: 10,
            width: 22,
            height: 22,
            borderBottom: `2px solid ${COLOR.gold}`,
            borderRight: `2px solid ${COLOR.gold}`,
            opacity: 0.7,
          }}
        />
        {label ? (
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              padding: "8px 14px",
              background: "rgba(5,7,10,0.86)",
              color: COLOR.ivory,
              fontFamily: FONT.mono,
              fontWeight: 700,
              fontSize: 13,
              letterSpacing: "0.16em",
              borderRight: "1px solid rgba(244,240,232,0.18)",
              borderBottom: "1px solid rgba(244,240,232,0.18)",
            }}
          >
            {label}
          </div>
        ) : null}
        <div
          style={{
            position: "absolute",
            right: 0,
            bottom: 0,
            padding: "7px 11px",
            background: "rgba(5,7,10,0.86)",
            color: "rgba(244,240,232,0.76)",
            fontFamily: FONT.mono,
            fontSize: 11,
            letterSpacing: "0.03em",
            borderLeft: "1px solid rgba(244,240,232,0.14)",
            borderTop: "1px solid rgba(244,240,232,0.14)",
          }}
        >
          {photo.credit} · {photo.license}
        </div>
        {note ? (
          <div
            style={{
              position: "absolute",
              left: 0,
              bottom: 0,
              maxWidth: "58%",
              padding: "8px 12px",
              background: "rgba(5,7,10,0.86)",
              color: "rgba(244,240,232,0.86)",
              fontFamily: FONT.mono,
              fontSize: 12,
              letterSpacing: "0.03em",
              lineHeight: 1.4,
              borderRight: "1px solid rgba(244,240,232,0.14)",
              borderTop: "1px solid rgba(244,240,232,0.14)",
            }}
          >
            {note}
          </div>
        ) : null}
        {footageChapterId && !footageFile ? (
          <div style={{
            position: "absolute", left: 10, bottom: 52, zIndex: 5, maxWidth: "92%",
            background: COLOR.crimson, color: COLOR.ivory, padding: "6px 11px",
            fontFamily: FONT.mono, fontWeight: 700, fontSize: 11, letterSpacing: "0.06em",
          }}>
            FOOTAGE ASLI MENUNGGU BERKAS: public/footage/kasus-duren-tiga-sambo/{footageChapterId}.mp4
          </div>
        ) : null}
        {children}
      </div>
    </div>
  );
}

export function CaptionTrack({
  chapter,
  dur,
  bottom = SAFE.bottom,
  maxWidth = SAFE.width,
}: {
  chapter: Chapter;
  dur: number;
  bottom?: number;
  maxWidth?: number;
}) {
  const frame = useCurrentFrame();
  const chunks = captionChunks(chapter.lines);
  const starts = chunkStarts(chapter.lines, dur);
  const ci = chunkIndexAt(chapter.lines, dur, frame);
  const start = starts[ci] ?? 0;
  const op = interpolate(frame, [start, start + 6], [0, 1], clamp);
  const rise = interpolate(frame, [start, start + 8], [8, 0], clamp);
  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        bottom,
        width: maxWidth,
        zIndex: 30,
      }}
    >
      <div
        style={{
          position: "relative",
          minHeight: 112,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "rgba(6,8,12,0.86)",
          padding: "20px 28px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            flex: 1,
            textAlign: "center",
            fontFamily: FONT.body,
            fontWeight: 600,
            fontSize: 35,
            lineHeight: 1.3,
            letterSpacing: "0.005em",
            color: COLOR.ivory,
            opacity: op,
            transform: `translateY(${rise}px)`,
          }}
        >
          {chunks[ci] ?? ""}
        </div>
      </div>
    </div>
  );
}

export function Stamp({
  text,
  sub,
  at,
  x,
  y,
  rotate = -4,
  color = COLOR.crimson,
  size = 28,
}: {
  text: string;
  sub?: string;
  at: number;
  x: number;
  y: number;
  rotate?: number;
  color?: string;
  size?: number;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < at) return null;
  const p = spring({
    frame: Math.max(0, frame - at),
    fps,
    config: { damping: 12, stiffness: 220 },
  });
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        zIndex: 24,
        transform: `rotate(${rotate}deg) scale(${0.88 + 0.12 * Math.min(1, p)})`,
        opacity: Math.min(1, p),
        border: `4px solid ${color}`,
        outline: `1px solid ${color}`,
        outlineOffset: 3,
        background: "rgba(6,8,12,0.88)",
        padding: "8px 11px",
        maxWidth: 540,
        boxShadow: "0 12px 34px rgba(0,0,0,0.5)",
      }}
    >
      <div style={{ border: `1px solid ${color}`, padding: "8px 12px" }}>
        <div
          style={{
            fontFamily: FONT.mono,
            fontWeight: 700,
            fontSize: size,
            letterSpacing: "0.07em",
            color,
            lineHeight: 1.1,
          }}
        >
          {text}
        </div>
        {sub ? (
          <div
            style={{
              fontFamily: FONT.mono,
              fontSize: 13,
              letterSpacing: "0.18em",
              color: "rgba(244,240,232,0.76)",
              marginTop: 6,
            }}
          >
            {sub}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function Banner({
  text,
  sub,
  at,
  x,
  y,
  rotate = -2,
}: {
  text: string;
  sub?: string;
  at: number;
  x: number;
  y: number;
  rotate?: number;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < at) return null;
  const p = spring({
    frame: Math.max(0, frame - at),
    fps,
    config: { damping: 14, stiffness: 200 },
  });
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        zIndex: 24,
        maxWidth: 960,
        transform: `rotate(${rotate}deg) scale(${0.92 + 0.08 * Math.min(1, p)})`,
        opacity: Math.min(1, p),
        background: COLOR.crimson,
        padding: "16px 22px",
        boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
      }}
    >
      <div
        style={{
          fontFamily: FONT.mono,
          fontWeight: 700,
          fontSize: 34,
          letterSpacing: "0.04em",
          color: COLOR.ivory,
          lineHeight: 1.1,
        }}
      >
        {text}
      </div>
      {sub ? (
        <div
          style={{
            fontFamily: FONT.mono,
            fontSize: 13,
            letterSpacing: "0.18em",
            color: "rgba(244,240,232,0.82)",
            marginTop: 7,
          }}
        >
          {sub}
        </div>
      ) : null}
    </div>
  );
}

export function PaperCard({
  x = SAFE.left,
  y = 430,
  w = SAFE.width,
  h = 760,
  delay = 10,
  children,
}: {
  x?: number;
  y?: number;
  w?: number;
  h?: number;
  delay?: number;
  children: React.ReactNode;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const raw = React.useId();
  const pid = "paper" + raw.replace(/[^a-zA-Z0-9]/g, "");
  const p = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 28, stiffness: 105 },
  });
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        height: h,
        zIndex: 14,
        background: COLOR.paper,
        color: COLOR.paperInk,
        overflow: "hidden",
        boxShadow: "0 30px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(26,23,18,0.35)",
        opacity: Math.min(1, p),
        transform: `translateY(${(1 - Math.min(1, p)) * 22}px)`,
      }}
    >
      <svg
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <defs>
          <pattern
            id={pid}
            width="18"
            height="18"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="0.9" fill="rgba(26,23,18,0.1)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${pid})`} />
      </svg>
      <div
        style={{
          position: "relative",
          zIndex: 1,
          padding: "38px 44px 30px 44px",
          height: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {children}
      </div>
    </div>
  );
}

export function PaperLabel({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        fontFamily: FONT.mono,
        fontWeight: 700,
        fontSize: 13,
        letterSpacing: "0.2em",
        color: "rgba(26,23,18,0.5)",
      }}
    >
      {children}
    </div>
  );
}

export function PaperRule({ margin = "18px 0" }: { margin?: string }) {
  return (
    <div style={{ height: 1, background: "rgba(26,23,18,0.2)", margin }} />
  );
}

export function TimelineNode({
  x,
  y,
  w = 880,
  date,
  title,
  detail,
  at,
  active,
  accent = COLOR.gold,
}: {
  x: number;
  y: number;
  w?: number;
  date: string;
  title: string;
  detail?: string;
  at: number;
  active: boolean;
  accent?: string;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < at) return null;
  const p = spring({
    frame: Math.max(0, frame - at),
    fps,
    config: { damping: 26, stiffness: 130 },
  });
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        display: "flex",
        gap: 18,
        alignItems: "flex-start",
        opacity: Math.min(1, p),
        transform: `translateX(${(1 - Math.min(1, p)) * -16}px)`,
        zIndex: 18,
      }}
    >
      <div
        style={{
          width: 78,
          paddingTop: 4,
          fontFamily: FONT.mono,
          fontWeight: 700,
          fontSize: 19,
          letterSpacing: "0.05em",
          color: active ? accent : COLOR.slate,
        }}
      >
        {date}
      </div>
      <div
        style={{
          width: 12,
          height: 12,
          marginTop: 10,
          background: active ? accent : COLOR.slate,
          boxShadow: active ? "0 0 0 4px rgba(217,180,74,0.22)" : undefined,
        }}
      />
      <div style={{ flex: 1 }}>
        <div
          style={{
            fontFamily: FONT.body,
            fontWeight: 600,
            fontSize: 35,
            lineHeight: 1.16,
            color: COLOR.ivory,
          }}
        >
          {title}
        </div>
        {detail ? (
          <div
            style={{
              marginTop: 6,
              fontFamily: FONT.mono,
              fontSize: 16,
              letterSpacing: "0.03em",
              color: COLOR.slate,
            }}
          >
            {detail}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function CreditLine({ left, right }: { left: string; right: string }) {
  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        right: SAFE.right,
        bottom: 236,
        zIndex: 40,
        display: "flex",
        justifyContent: "space-between",
        gap: 20,
        fontFamily: FONT.mono,
        fontSize: 11,
        letterSpacing: "0.08em",
        color: "rgba(137,147,163,0.85)",
      }}
    >
      <div>{left}</div>
      <div style={{ textAlign: "right" }}>{right}</div>
    </div>
  );
}

export function IdCard({
  photo,
  name,
  role,
  x,
  y,
  w = 210,
  h = 250,
  at,
}: {
  photo: PhotoAsset;
  name: string;
  role: string;
  x: number;
  y: number;
  w?: number;
  h?: number;
  at: number;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < at) return null;
  const p = spring({
    frame: Math.max(0, frame - at),
    fps,
    config: { damping: 20, stiffness: 160 },
  });
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        zIndex: 26,
        opacity: Math.min(1, p),
        transform: `translateY(${(1 - Math.min(1, p)) * 14}px)`,
        border: "1px solid rgba(244,240,232,0.26)",
        background: COLOR.panel,
        overflow: "hidden",
        boxShadow: "0 20px 50px rgba(0,0,0,0.55)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 7,
          padding: "7px 10px",
          background: "rgba(6,8,12,0.85)",
          borderBottom: `1px solid ${COLOR.line}`,
        }}
      >
        <span
          style={{
            width: 7,
            height: 7,
            background: COLOR.gold,
            display: "inline-block",
          }}
        />
        <span
          style={{
            fontFamily: FONT.mono,
            fontWeight: 700,
            fontSize: 10,
            letterSpacing: "0.18em",
            color: COLOR.gold,
          }}
        >
          {role}
        </span>
      </div>
      <div
        style={{
          position: "relative",
          height: h - 34,
          overflow: "hidden",
          background: COLOR.black,
        }}
      >
        <Img
          src={staticFile(photo.src)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: photo.position ?? "center",
            filter:
              "grayscale(0.48) contrast(1.08) brightness(0.86) saturate(0.82)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(10,13,18,0.12)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 6,
            border: "1px solid rgba(244,240,232,0.22)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 0,
            bottom: 0,
            padding: "4px 7px",
            background: "rgba(5,7,10,0.82)",
            fontFamily: FONT.mono,
            fontSize: 8,
            letterSpacing: "0.1em",
            color: "rgba(244,240,232,0.78)",
          }}
        >
          FOTO ARSIP
        </div>
      </div>
      <div
        style={{
          padding: "9px 12px 11px",
          borderTop: `1px solid ${COLOR.line}`,
        }}
      >
        <div
          style={{
            fontFamily: FONT.body,
            fontWeight: 600,
            fontSize: 18,
            color: COLOR.ivory,
          }}
        >
          {name}
        </div>
      </div>
    </div>
  );
}
