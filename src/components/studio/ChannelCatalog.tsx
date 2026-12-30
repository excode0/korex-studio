import Link from "next/link";
import type { ChannelId } from "@/content/types";
import { casesByChannel, channelStats, CHANNEL_META } from "@/lib/cases";
import { toCardData } from "@/lib/card-data";
import { formatDay } from "@/lib/story";
import { Catalog } from "./Catalog";

export function ChannelCatalog({ channel }: { channel: ChannelId }) {
  const meta = CHANNEL_META[channel];
  const cases = casesByChannel(channel).map(toCardData);
  const s = channelStats(channel);
  return (
    <div className="wrap">
      <section className="hero">
        <span className="kicker">
          Channel · {s.cases} konten · {formatDay(s.photos)} foto arsip · {formatDay(s.sources)} sumber
        </span>
        <h1>{meta.label}</h1>
        <p className="lede">
          <b>{meta.tagline}.</b> {meta.description}
        </p>
        <p style={{ marginTop: 18, fontFamily: "var(--display)", letterSpacing: "0.06em" }}>
          <Link href="/" style={{ color: "var(--fog)", textDecoration: "underline", textUnderlineOffset: 4 }}>
            ← Semua channel
          </Link>
        </p>
      </section>
      <section>
        <Catalog cases={cases} />
      </section>
    </div>
  );
}
