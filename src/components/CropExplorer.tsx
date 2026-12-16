"use client";
import { useId, useMemo, useState } from "react";
import { CROPS } from "@/content/crops";

export function CropExplorer({ limit }: { limit?: number }) {
  const [q, setQ] = useState("");
  const id = useId();
  const list = useMemo(() => CROPS.map((c, i) => ({ c, i })).filter(({ c }) => c.toLowerCase().includes(q.trim().toLowerCase())), [q]);
  return (
    <div>
      <label className="eyebrow" htmlFor={id}>FIND A CROP</label>
      <input id={id} className="crop-search" type="search" placeholder="Search supported crops…" value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" aria-controls={`${id}-grid`} />
      <p className="crop-count" role="status" aria-live="polite">{list.length === 0 ? "No matching crop in the picker." : `Showing ${list.length} of ${CROPS.length} options`}</p>
      <div className="crop-grid" id={`${id}-grid`}>
        {(limit ? list.slice(0, limit) : list).map(({ c, i }) => (
          <div className="crop-item" key={c}><span className="crop-symbol" aria-hidden>{String(i + 1).padStart(2, "0")}</span>{c}</div>
        ))}
      </div>
    </div>
  );
}
