"use client";

import { useState } from "react";
import { useReader } from "./ReaderState";
import { confetti } from "./confetti";

const scenarios = [
  { who: "Maya sets her own goal of one new album a week. She uses Last.fm to keep track but keeps her profile private.", answer: "game", why: "She set the goal and can step away. The record serves her purposes." },
  { who: "Jon skips the songs he actually wants to hear so he won’t place “most mainstream” in this week’s group ranking.", answer: "captured", why: "The ranking now decides what he listens to. He has lost authorship." },
  { who: "Priya keeps a shared playlist of songs she wants her friends to hear, with no counts attached.", answer: "game", why: "It’s a tool she controls. Nothing ranks her, and nothing asks her to keep going." },
  { who: "Sam leaves an album looping overnight on mute to win back an artist’s crown from a friend.", answer: "captured", why: "The play count has replaced the listening it was supposed to measure." },
];

export default function Scenarios() {
  const { setChoice } = useReader();
  const [picks, setPicks] = useState<Record<number, string>>({});

  return (
    <ul className="scen">
      {scenarios.map((s, si) => {
        const pick = picks[si];
        return (
          <li key={si}>
            <p>{s.who}</p>
            <div className="choices">
              {(["game", "captured"] as const).map((a) => (
                <button
                  key={a}
                  className="btn"
                  aria-pressed={pick === a}
                  onClick={(e) => {
                    if (a === s.answer && pick !== a) confetti(e.currentTarget);
                    setChoice(si, a);
                    setPicks((p) => ({ ...p, [si]: a }));
                  }}
                >
                  {a === "game" ? "Healthy game" : "Captured"}
                </button>
              ))}
            </div>
            {pick && (
              <div className="verdict">
                <b>
                  {pick === s.answer
                    ? "Yup! "
                    : "I’d call it " + (s.answer === "game" ? "a healthy game. " : "captured. ")}
                </b>
                {s.why}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
