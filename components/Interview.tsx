"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Slot } from "./RefImage";
import { Cite } from "./Cite";
import { prefersReducedMotion } from "./ReaderState";

/* pair = which paragraph ("beat") of the article each message belongs to */
const messages: { me: boolean; pair: number; text: string }[] = [
  { me: true, pair: 0, text: "Have you ever picked a restaurant mostly because of how it would affect your Beli list or ranking?" },
  { me: false, pair: 0, text: "no never" },
  { me: true, pair: 3, text: "If you eat somewhere great and forget to log it, does it feel like it counts less?" },
  { me: false, pair: 3, text: "no i dont think it would count less but if i forgot i feel like i would go back and rank it later" },
  { me: true, pair: 1, text: "When Beli asks “which was better?”, has it ever been hard to choose because the two meals were good in different ways?" },
  { me: false, pair: 1, text: "yes definitely, theres a cant choose button too thats like a tie option" },
  { me: true, pair: 2, text: "Do you ever go back to a favorite place you’ve already ranked, or do you mostly try new ones? Why?" },
  { me: false, pair: 2, text: "i mainly go and try new ones because theres so many restaurants that have been recommended to me that i want to try and also i spend a limited amount of time in whatever city so i feel like i should explore all of the options first" },
  { me: true, pair: 2, text: "Have you turned off or ignored anything in the app, like notifications, leaderboards or friend activity?" },
  { me: false, pair: 2, text: "sometimes i ignore the new lists but i feel like the notification are all pretty informative atl for me" },
  { me: true, pair: 3, text: "What has Beli genuinely added to how you eat?" },
  { me: false, pair: 3, text: "it has definitely helped me find new restaurants to try and keep track of places ive tried" },
  { me: true, pair: 3, text: "Do you keep any food list outside the app, like a notes-app list or a personal ranking? Has it ever changed where you went?" },
  { me: false, pair: 3, text: "nope, yea if i dont know where i want to eat then i will look on beli or google maps etc" },
];

/* One paragraph per scroll step; its messages are the ones whose pair matches its index. */
const beats: ReactNode[] = [
  <>
    <p>My friend Eric is the most devoted Beli user I know, so I expected the interview to prove my point. It didn’t.</p>
    <p>He’s never picked a restaurant for the sake of his list.</p>
  </>,
  <>
    <p>One thing did land. Comparing meals that are good in different ways is hard, and Beli’s fix is a “can’t choose” button.</p>
    <p>Even a tie still puts both meals on one scale.</p>
  </>,
  <>
    <p>
      He skips the lists the app pushes and reads notifications as information. On the second layer, the social game,
      he barely plays.
    </p>
    <p>
      That’s close to what <Cite to="twitterGamifies">Nguyen et al. in “Twitter Gamifies the Conversation”</Cite> call a{" "}
      <span className="hit">value-independent user: someone who treats the scores as tools, not goals.</span>
    </p>
  </>,
  <>
    <p>
      The first layer is another story though. Beli is how Eric keeps track of places he’s tried, and if he forgot to log a meal, he’d still go back and rank it later.
    </p>
    <p>A mindful user can opt out of the competitive aspect, but the record still does its work.</p>
  </>,
];

export default function Interview() {
  const steps = beats.length;
  const ivRef = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(0);
  const [out, setOut] = useState(false);

  /* Same mechanism as the premises: the section is pinned, and scroll progress through it picks the step. */
  useEffect(() => {
    const iv = ivRef.current;
    if (!iv) return;
    let current = 0;
    let swapTimer: ReturnType<typeof setTimeout> | undefined;
    let ticking = false;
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
    const onScroll = () => {
      const r = iv.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const prog = span > 0 ? Math.min(Math.max(-r.top / span, 0), 0.9999) : 0;
      show(Math.floor(prog * steps));
    };
    const tick = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        onScroll();
        ticking = false;
      });
    };
    window.addEventListener("scroll", tick, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", tick);
      window.removeEventListener("resize", onScroll);
      clearTimeout(swapTimer);
    };
  }, [steps]);

  return (
    <div className="iv" ref={ivRef} style={{ "--steps": steps } as CSSProperties}>
      <div className={out ? "iv-stage out" : "iv-stage"}>
        <div className="handset">
          <div className="contact">
            <Slot refId="interview-avatar" as="div" />
            Eric
          </div>
          <div className="thread" aria-label="Text interview">
            {messages.map((m, i) => (
              <div key={i} className={["bubble", m.me ? "me" : "them", m.pair !== shown && "off"].filter(Boolean).join(" ")}>
                {m.text}
              </div>
            ))}
          </div>
        </div>
        <div className="iv-text">
          {beats.map((b, i) => (
            <div key={i} className={i === shown ? "iv-beat" : "iv-beat off"}>
              {b}
            </div>
          ))}
          <div className="argue-dots" aria-hidden="true">
            {beats.map((_, k) => (
              <span key={k} className={k <= shown ? "on" : undefined} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
