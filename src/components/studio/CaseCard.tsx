import Link from "next/link";
import type { CardData } from "@/lib/card-data";
import { STATUS_LABEL, SUBGENRE_LABEL } from "@/lib/labels";

export function CaseCard({ data }: { data: CardData }) {
  const statusClass = data.status === "vonis-inkrah" || data.status === "historis" ? "ok" : "warn";
  return (
    <article className="card">
      <Link href={`/criminal/${data.slug}`} className="cover" aria-label={`Buka riset: ${data.title}`}>
        {data.coverImageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={data.coverImageUrl} alt={data.coverLabel} loading="lazy" className="duotone" />
        ) : (
          <div style={{ height: "100%", display: "grid", placeItems: "center", background: "#141b24", padding: 20 }}>
            <span style={{ fontFamily: "var(--display)", fontWeight: 900, letterSpacing: "0.2em", color: "var(--fog)", textTransform: "uppercase", fontSize: 13, textAlign: "center" }}>
              {data.coverLabel}
            </span>
          </div>
        )}
        <span className="tag">{data.region === "Indonesia" ? "Indonesia" : "Dunia"} · {data.yearLabel.split("–")[0].trim()}</span>
        {data.coverImageUrl && <span className="credit" title={data.coverCredit}>{data.coverCredit}</span>}
      </Link>
      <div className="body">
        <h3>
          <Link href={`/criminal/${data.slug}`}>{data.title}</Link>
        </h3>
        <p className="sub">{data.subtitle}</p>
        <div className="meta">
          <span>{SUBGENRE_LABEL[data.subGenre]}</span>
          <span className={statusClass}>{STATUS_LABEL[data.status]}</span>
          <span>{data.sourceCount} sumber</span>
          <span>{data.photoCount} foto arsip</span>
        </div>
        <Link className="cta" href={`/preview/${data.slug}`}>▶ Tonton 9:16</Link>
      </div>
    </article>
  );
}
