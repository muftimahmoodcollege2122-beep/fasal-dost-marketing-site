"use client";
import { useState } from "react";

const ITEMS: [string, string][] = [
  ["Even, good lighting", "Natural daylight is usually easier than harsh glare or deep shade."],
  ["The plant part is in focus", "Tap the screen where the visible change appears."],
  ["The full affected area is visible", "Avoid an extreme close-up only; show where it sits on the plant."],
  ["No heavy filters or screenshots", "Use the original photograph where it is available."],
  ["A second view, if useful", "Where the product supports it, a wider shot can add context."],
];

/** A small, honest interactive aid. State stays in the browser; nothing is sent or stored. */
export function PhotoChecklist() {
  const [done, setDone] = useState<boolean[]>(ITEMS.map(() => false));
  const n = done.filter(Boolean).length;
  return (
    <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
      <legend className="sr-only">Photo checklist</legend>
      <div className="checklist-progress"><span>{n === ITEMS.length ? "Ready to take the photo." : "Before you submit a photo"}</span><span>{n} / {ITEMS.length}</span></div>
      <div className="meter" aria-hidden><span style={{ width: `${(n / ITEMS.length) * 100}%` }} /></div>
      <div className="checklist">
        {ITEMS.map(([t, d], i) => (
          <label key={t}>
            <input type="checkbox" checked={done[i]} onChange={() => setDone(done.map((v, j) => (j === i ? !v : v)))} />
            <span>{t}<small>{d}</small></span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
