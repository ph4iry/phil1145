"use client";

import { useEffect, useRef, useState } from "react";
import { Slot } from "./RefImage";
import { Cite } from "./Cite";
import { prefersReducedMotion, useReader } from "./ReaderState";

/* Gallery slot ids per step. Step 4 and 5 share the last gallery. */
const galleries: { cls: string; slots: { id: string; tall?: boolean }[] }[] = [
  { cls: "gal-0", slots: [{ id: "argue-0-1" }, { id: "argue-0-2" }, { id: "argue-0-3" }, { id: "argue-0-4" }] },
  {
    cls: "gal-1",
    slots: [
      { id: "argue-1-1" }, { id: "argue-1-2" }, { id: "argue-1-3" },
      { id: "argue-1-4" }, { id: "argue-1-5" }, { id: "argue-1-6" },
    ],
  },
  { cls: "gal-2", slots: [{ id: "argue-2-1", tall: true }] },
  { cls: "gal-3", slots: [{ id: "argue-3-1" }] },
];

export default function Argue() {
  const { scoreExample } = useReader();
  const premises = [
    { claim: "Many human activities aim at rich, plural, hard-to-measure values.", ex: "A dinner can matter because of who was there." },
    { claim: "Games offer the pleasure of value clarity by replacing those values with simple, explicit goals.", ex: "You knew exactly what to do a moment ago: pick one." },
    { claim: "When a platform attaches simple metrics to an activity, it gives that activity the structure of a game.", ex: scoreExample },
    { claim: "Because clarity feels good, people start pursuing the metric instead of the original value.", ex: "Next time, would you pick the restaurant that raises your list, or the one you love?" },
    { claim: "So platforms that gamify an activity tend to cause value capture: the metric displaces the value it was meant to track.", ex: "" },
  ];
  const steps = premises.length;

  const argueRef = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(0);
  const [out, setOut] = useState(false);
  const [hint, setHint] = useState(false);

  useEffect(() => {
    const argue = argueRef.current;
    if (!argue) return;
    let current = 0;
    let swapTimer: ReturnType<typeof setTimeout> | undefined;
    let hintTimer: ReturnType<typeof setTimeout> | undefined;
    let hintOn = false;
    let ticking = false;
    const setHintOn = (v: boolean) => {
      hintOn = v;
      setHint(v);
    };
    const pinned = () => {
      const r = argue.getBoundingClientRect();
      return r.top <= 1 && r.bottom >= window.innerHeight - 1;
    };
    const show = (i: number) => {
      if (i === current) return;
      current = i;
      if (prefersReducedMotion()) {
        setShown(i);
        return;
      }
      clearTimeout(swapTimer);
      setOut(true);
      swapTimer = setTimeout(() => {
        setShown(i);
        setOut(false);
      }, 180);
    };
    /* If the reader lingers on one premise, suggest scrolling on */
    const armHint = () => {
      setHintOn(false);
      clearTimeout(hintTimer);
      if (pinned()) hintTimer = setTimeout(() => setHintOn(true), 3500);
    };
    const onScroll = () => {
      const r = argue.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const prog = span > 0 ? Math.min(Math.max(-r.top / span, 0), 0.9999) : 0;
      const before = current;
      show(Math.floor(prog * steps));
      if (current !== before || !hintOn) armHint();
      if (!pinned()) {
        setHintOn(false);
        clearTimeout(hintTimer);
      }
    };
    const onScrollTick = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        onScroll();
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScrollTick, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScrollTick);
      window.removeEventListener("resize", onScroll);
      clearTimeout(swapTimer);
      clearTimeout(hintTimer);
    };
  }, [steps]);

  const p = premises[shown];
  const gal = Math.min(shown, 3);
  const final = shown === steps - 1;

  return (
    <>
      <div className="argue" ref={argueRef} style={{ ["--steps" as string]: steps }}>
        <div className="argue-stage">
          <div className="argue-text">
            <p className="say">So what was that for?</p>
            <p className="argue-intro">
              C. Thi Nguyen, Meica Magnani, and Susan Kennedy{" "}
              <Cite to="twitterGamifies">argue that Twitter gamifies conversation</Cite>. Communication
              aims at rich things like understanding, connection, and truth. Twitter swaps those for likes and retweets,
              numbers that feel like a score. Nguyen and his coauthors call the result{" "}
              <span className="hit">
                <em>value capture</em>: a simple, outside metric quietly replaces the value it was supposed to track.
              </span>  Notice the ranking of the meals was a small example of this effect in action. Keep scrolling for the full argument!
            </p>
            <div className={["argue-card", out && "out", final && "final"].filter(Boolean).join(" ")} aria-hidden="true">
              <span className="argue-num">{shown + 1}</span>
              <div>
                <p className="argue-claim">{p.claim}</p>
                {p.ex && <p className="argue-ex">{p.ex}</p>}
              </div>
            </div>
            <div className="argue-dots" aria-hidden="true">
              {premises.map((_, k) => (
                <span key={k} className={k <= shown ? "on" : undefined} />
              ))}
            </div>
            <p className={hint ? "argue-hint on" : "argue-hint"} aria-hidden="true">
              Keep scrolling
            </p>
          </div>
          <div className="argue-gallery" aria-hidden="true">
            {galleries.map((g, i) => (
              <div key={g.cls} className={`gal ${g.cls}${i === gal ? " on" : ""}`}>
                {g.slots.map((s) => (
                  <Slot key={s.id} refId={s.id} className={s.tall ? "shot-tall" : undefined} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <ol className="sr-only">
        {premises.map((q) => (
          <li key={q.claim}>{q.claim + (q.ex ? " " + q.ex : "")}</li>
        ))}
      </ol>
    </>
  );
}
