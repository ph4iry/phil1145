"use client";

import { useState, type CSSProperties } from "react";
import { Slot } from "./RefImage";

const notes = [
  { pin: 0, side: "left", y: "23%", verb: "Demands", layer: 1, text: "To be in the weekly ranking at all, your listening has to be connected and counted." },
  { pin: 1, side: "right", y: "41%", verb: "Requests", layer: 2, text: "The weekly ranking arrives unasked. You never entered a contest, but you’re told where you placed: saddest, most mainstream, most minutes." },
  { pin: 2, side: "left", y: "58%", verb: "Discourages", layer: 1, text: "Scrobbling is on by default. Keeping a song off the record means turning it off, so not being counted becomes the deliberate act." },
  { pin: 3, side: "right", y: "78%", verb: "Encourages", layer: 2, text: "For anyone already competitive, crowns reward playing an artist more than your friends, and any crown can be taken away with the next play." },
] as const;

const screens = [
  { refId: "annot-1", top: "10%" },
  { refId: "annot-2", top: "30%" },
  { refId: "annot-3", top: "50%" },
  { refId: "annot-4", top: "70%" },
];

export default function Annotated() {
  const [hover, setHover] = useState<number | null>(null);
  const column = (side: "left" | "right") => (
    <div className={`annot-col ${side}`}>
      {notes
        .filter((n) => n.side === side)
        .map((n) => (
          <div
            key={n.pin}
            className="note"
            style={{ "--y": n.y, "--o": n.pin + 1 } as CSSProperties}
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
      <div className="handset">
        <div className="screen">
          {screens.map((s) => (
            <Slot key={s.refId} refId={s.refId} className="seg" style={{ top: s.top }} />
          ))}
        </div>
        {notes.map((n) => (
          <span
            key={n.pin}
            className={`pin ${n.side === "left" ? "l" : "r"}${hover === n.pin ? " on" : ""}`}
            style={{ top: n.y }}
          >
            {n.pin + 1}
          </span>
        ))}
      </div>
      {column("right")}
    </div>
  );
}
