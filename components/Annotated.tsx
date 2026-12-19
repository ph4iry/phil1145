"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Slot } from "./RefImage";

const notes = [
  { pin: 0, side: "left", verb: "Demands", layer: 1, text: "To be in the weekly ranking at all, your listening has to be connected and counted." },
  { pin: 1, side: "right", verb: "Requests", layer: 2, text: "The weekly ranking arrives unasked, and it requests that you check where you placed and compare yourself to your friends. You didn’t join for a contest, but you’re told your place anyway, because comparison is the backbone of the app." },
  { pin: 2, side: "left", verb: "Discourages", layer: 1, text: "Scrobbling is on by default. Keeping a song off the record means turning it off, so not being counted becomes the deliberate act." },
  { pin: 3, side: "right", verb: "Encourages", layer: 2, text: "For anyone already competitive, crowns reward playing an artist more than your friends, and any crown can be taken away with the next play." },
] as const;

/* One screenshot per note, stacked top to bottom at natural height; the phone grows to fit. */
const screens = ["annot-1", "annot-2", "annot-3", "annot-4"];

/* Before measuring (and on the server), spread the pins evenly. */
const fallback = screens.map((_, i) => `${((i + 0.5) / screens.length) * 100}%`);

export default function Annotated() {
  const [hover, setHover] = useState<number | null>(null);
  const handsetRef = useRef<HTMLDivElement>(null);
  /* Vertical center of each screenshot, relative to the phone, so pins and notes line up with it */
  const [ys, setYs] = useState<string[]>(fallback);

  useEffect(() => {
    const handset = handsetRef.current;
    if (!handset) return;
    const measure = () => {
      const top = handset.getBoundingClientRect().top;
      const segs = handset.querySelectorAll<HTMLElement>(".seg");
      setYs(
        [...segs].map((el) => {
          const r = el.getBoundingClientRect();
          return `${Math.round(r.top - top + r.height / 2)}px`;
        }),
      );
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(handset);
    handset.querySelectorAll(".seg").forEach((el) => ro.observe(el));
    return () => ro.disconnect();
  }, []);
  const column = (side: "left" | "right") => (
    <div className={`annot-col ${side}`}>
      {notes
        .filter((n) => n.side === side)
        .map((n) => (
          <div
            key={n.pin}
            className="note"
            style={{ "--y": ys[n.pin], "--o": n.pin + 1 } as CSSProperties}
            onMouseEnter={() => setHover(n.pin)}
            onMouseLeave={() => setHover(null)}
          >
            <div className="verb">
              <i>{n.pin + 1}</i>
              {n.verb}
              <span className="layer-tag">Layer {n.layer}</span>
            </div>
            <p>{n.text}</p>
          </div>
        ))}
    </div>
  );

  return (
    <div className="annot">
      {column("left")}
      <div className="handset" ref={handsetRef}>
        <div className="screen">
          {screens.map((s) => (
            <Slot key={s} refId={s} className="seg" />
          ))}
        </div>
        {notes.map((n) => (
          <span
            key={n.pin}
            className={`pin ${n.side === "left" ? "l" : "r"}${hover === n.pin ? " on" : ""}`}
            style={{ top: ys[n.pin] }}
          >
            {n.pin + 1}
          </span>
        ))}
      </div>
      {column("right")}
    </div>
  );
}
