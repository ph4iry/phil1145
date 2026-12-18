"use client";

import { useEffect, useRef, useState } from "react";
import { RefImg } from "./RefImage";
import { Deco } from "./Decos";
import { prefersReducedMotion, useReader, type Meal } from "./ReaderState";

/* Each meal's photo is the image slot named by refId in data/images.json. */
const meals: Meal[] = [
  { name: "Panda Express, Wendy's, and Wings Over", detail: "Celebrating fast food friendsgiving with my friends!", refId: "meal-1", profileType: "Friendsgiving host", badge: "Most sentimental", memory: "A fast food friendsgiving" },
  { name: "growl growl", detail: "My best friends and I went there right when it opened!", refId: "meal-2", profileType: "Opening-day regular", badge: "Most loyal" },
  { name: "Raising Canes", detail: "Did you know the Golden Raising Canes has all the walls plated gold for its golden birthday?", refId: "meal-3", profileType: "Landmark chaser", badge: "Most touristy" },
  { name: "Soul on Shawmut", detail: "My boyfriend and I wanted to try somewhere new before a party and we found this place a couple blocks from my apartment.", refId: "meal-4", profileType: "New-place hunter", badge: "Most adventurous" },
];
const scores = [9.2, 8.0, 6.6, 5.1];

/* Layer two: the app ranks the rankers. Your badge comes from your top meal. */
function leaderboard(top: Meal) {
  return [
    { who: "You", badge: top.badge, pts: 87 },
    { who: "Sample friend", badge: "Most mainstream", pts: 92 },
    { who: "Sample friend", badge: "Least mainstream", pts: 74 },
  ].sort((a, b) => b.pts - a.pts);
}

export default function RankingHero() {
  const { setTop, setScoreExample } = useReader();
  const [pair, setPair] = useState<[Meal, Meal] | null>(null);
  const [round, setRound] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [sorted, setSorted] = useState<Meal[] | null>(null);
  const [faded, setFaded] = useState(false);
  const resolver = useRef<((aWins: boolean) => void) | null>(null);

  /* Binary insertion sort, asking the reader for each comparison. */
  useEffect(() => {
    let cancelled = false;
    const ask = (a: Meal, b: Meal) =>
      new Promise<boolean>((resolve) => {
        if (cancelled) return;
        setLeaving(false);
        setPair([a, b]);
        setRound((r) => r + 1);
        resolver.current = resolve;
      });

    (async () => {
      const out = [meals[0]];
      for (let i = 1; i < meals.length; i++) {
        const item = meals[i];
        let lo = 0;
        let hi = out.length;
        while (lo < hi) {
          const mid = (lo + hi) >> 1;
          if (await ask(item, out[mid])) hi = mid;
          else lo = mid + 1;
        }
        out.splice(lo, 0, item);
      }
      if (cancelled) return;
      setSorted(out);
      setTop(out[0], scores[0]);
      const g = out.findIndex((m) => m.memory);
      if (g >= 0) setScoreExample(`${out[g].memory} is now a ${scores[g].toFixed(1)}.`);
      /* Show the stories first, then cross them out so the loss is visible as it happens */
      setTimeout(() => setFaded(true), prefersReducedMotion() ? 0 : 1400);
    })();
    return () => {
      cancelled = true;
    };
  }, [setTop, setScoreExample]);

  function pick(aWins: boolean) {
    if (leaving) return;
    setLeaving(true);
    setTimeout(() => resolver.current?.(aWins), prefersReducedMotion() ? 0 : 340);
  }

  return (
    <header className="hero" id="top">
      <Deco icon="star" keep top="2rem" left="calc(50% - 31rem)" rotate={-12} size={64} />
      <Deco icon="spark" keep top="8rem" right="calc(50% - 30rem)" size={46} />
      <Deco icon="bowl" top="26rem" left="calc(50% - 30rem)" size={76} rotate={8} />
      <Deco icon="fork" top="30rem" right="calc(50% - 31rem)" size={62} rotate={-10} />
      <div className="col">
        <h1>Which do you think was better?</h1>
        {!sorted && (
          <>
            <p className="lede">Pick the better meal in each pair.</p>
            <div className={leaving ? "pair leaving" : "pair"} key={round}>
              {pair &&
                pair.map((m, i) => (
                  <button
                    key={m.name}
                    className={"meal " + (i === 0 ? "left" : "right")}
                    aria-label={m.name + ". " + m.detail}
                    onClick={() => pick(i === 0)}
                  >
                    <span className="photo">
                      <RefImg refId={m.refId} />
                    </span>
                    <span className="cap">{m.name}</span>
                    <span className="sub">{m.detail}</span>
                  </button>
                ))}
            </div>
          </>
        )}
        {sorted && (
          <div>
            <p className="results-lead">Here are your rankings, the way an app would require you to save them.</p>
            <ol className={faded ? "results faded" : "results"}>
              {sorted.map((m, i) => (
                <li key={m.name}>
                  <span className="num">{scores[i].toFixed(1)}</span>
                  <div>
                    <div className="name">{m.name}</div>
                    <div className="detail">{m.detail}</div>
                    <span className="lost-tag">Optional</span>
                  </div>
                </li>
              ))}
            </ol>
            <p>
              Beli will let you add a note, but it never makes you. What it requires is the ranking: the order and the
              number. The reasons you picked, who you were with, what the night was for, why it stuck with you, are
              optional extras. Those are the parts crossed out here.
            </p>
            <div className="layer2">
              <p className="layer2-lead">Now add your friends. The app ranks the rankers.</p>
              <ol className="board">
                {leaderboard(sorted[0]).map((r, i) => (
                  <li key={i} className={r.who === "You" ? "me" : undefined}>
                    <span className="place">#{i + 1}</span>
                    <span className="who">{r.who}</span>
                    <span className="badge">{r.badge}</span>
                    <span className="pts">{r.pts} pts</span>
                  </li>
                ))}
              </ol>
              <p>That second scoreboard is the meta-game: your rankings, ranked.</p>
            </div>
            <a className="btn primary" href="#name">
              Keep reading
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
