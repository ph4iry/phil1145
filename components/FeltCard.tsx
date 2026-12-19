"use client";

import { useState } from "react";
import { Slot } from "./RefImage";

type Props = {
  feltRef: string;
  trackedRef: string;
  felt: string;
  score: string;
  meta: string;
};

export default function FeltCard({ feltRef, trackedRef, felt, score, meta }: Props) {
  const [view, setView] = useState<"felt" | "tracked">("tracked");
  return (
    <article className="card">
      <div className="toggle" role="group" aria-label="View">
        <button aria-pressed={view === "tracked"} onClick={() => setView("tracked")}>
          What the app kept
        </button>
        <button aria-pressed={view === "felt"} onClick={() => setView("felt")}>
          How it felt
        </button>
      </div>
      <div className="tracked" hidden={view !== "tracked"}>
        <span className="num">{score}</span>
        <span className="meta">{meta}</span>
        <Slot refId={trackedRef} className="shot" />
      </div>
      <div className="felt" hidden={view !== "felt"}>
        <Slot refId={feltRef} />
        <p>{felt}</p>
      </div>
    </article>
  );
}
