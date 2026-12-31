"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { ReadinessRow } from "@/lib/readiness";

const ISSUE_FILTERS = ["semua", "bermasalah", "siap", "vo", "foto", "impor", "durasi", "backsound"] as const;

export function ReadinessTable({ rows }: { rows: ReadinessRow[] }) {
  const [channel, setChannel] = useState("semua");
  const [issue, setIssue] = useState<(typeof ISSUE_FILTERS)[number]>("semua");
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return rows.filter((r) => {
      if (channel !== "semua" && r.channel !== channel) return false;
      if (issue === "bermasalah" && r.ready) return false;
      if (issue === "siap" && !r.ready) return false;
      if (issue === "vo" && !r.issues.some((i) => i.startsWith("VO"))) return false;
      if (issue === "foto" && !r.issues.includes("foto kosong")) return false;
      if (issue === "impor" && !r.issues.some((i) => i.startsWith("impor"))) return false;
      if (issue === "durasi" && !r.issues.some((i) => i.startsWith("durasi"))) return false;
      if (issue === "backsound" && !r.issues.includes("backsound")) return false;
      if (needle && !`${r.slug} ${r.title}`.toLowerCase().includes(needle)) return false;
      return true;
    });
  }, [rows, channel, issue, q]);

  return (
    <>
      <div className="filters" role="search">
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari slug/judul…" aria-label="Cari konten" />
        <select value={channel} onChange={(e) => setChannel(e.target.value)} aria-label="Filter channel">
          <option value="semua">Semua channel</option>
          <option value="timenull">TimeNull</option>
          <option value="korex">Korex</option>
          <option value="excode">EXCODE</option>
        </select>
      </div>
      <div className="chiprow" aria-label="Filter masalah">
        {ISSUE_FILTERS.map((f) => (
          <button key={f} type="button" className="chip" aria-pressed={issue === f} onClick={() => setIssue(f)}>
            {f}
          </button>
        ))}
        <span style={{ marginLeft: 12, alignSelf: "center", fontFamily: "var(--mono, monospace)", fontSize: 12 }}>
          {filtered.length} konten
        </span>
      </div>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ textAlign: "left", borderBottom: "1px solid rgba(255,255,255,0.18)" }}>
              <th style={{ padding: "8px 10px" }}>Konten</th>
              <th style={{ padding: "8px 10px" }}>Durasi</th>
              <th style={{ padding: "8px 10px" }}>VO</th>
              <th style={{ padding: "8px 10px" }}>Foto item/berkas</th>
              <th style={{ padding: "8px 10px" }}>Masalah</th>
              <th style={{ padding: "8px 10px" }}>Tautan</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => (
              <tr key={r.slug} style={{ borderBottom: "1px solid rgba(255,255,255,0.07)", opacity: r.ready ? 0.85 : 1 }}>
                <td style={{ padding: "7px 10px" }}>
                  <b>{r.title}</b>
                  <div style={{ opacity: 0.65, fontSize: 11 }}>{r.slug} · {r.channel}</div>
                </td>
                <td style={{ padding: "7px 10px" }}>{r.seconds}s</td>
                <td style={{ padding: "7px 10px" }}>{r.voHave}/{r.voTotal}</td>
                <td style={{ padding: "7px 10px" }}>{r.photoItems}/{r.itemTotal} · {r.photoFiles} berkas</td>
                <td style={{ padding: "7px 10px" }}>
                  {r.ready ? (
                    <span style={{ color: "#7bd88f" }}>SIAP</span>
                  ) : (
                    r.issues.map((i) => (
                      <span key={i} style={{ display: "inline-block", marginRight: 6, padding: "1px 7px", borderRadius: 999, background: "rgba(232,72,72,0.18)", color: "#ff9d9d", fontSize: 11 }}>
                        {i}
                      </span>
                    ))
                  )}
                </td>
                <td style={{ padding: "7px 10px", whiteSpace: "nowrap" }}>
                  <Link href={`/preview/${r.slug}`} style={{ textDecoration: "underline" }}>preview</Link>
                  {" · "}
                  <Link href={`/criminal/${r.slug}`} style={{ textDecoration: "underline" }}>riset</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {filtered.length === 0 ? <div className="empty">Tidak ada konten yang cocok dengan filter.</div> : null}
    </>
  );
}
