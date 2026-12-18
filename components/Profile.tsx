"use client";

import { useEffect, useRef, useState } from "react";
import { Slot } from "./RefImage";
import { Deco } from "./Decos";
import { confetti } from "./confetti";
import { prefersReducedMotion, useReader } from "./ReaderState";

export default function Profile() {
  const { read } = useReader();
  const sectionRef = useRef<HTMLElement>(null);
  const [type, setType] = useState("Reader");
  const [rows, setRows] = useState<[string, string][]>([]);
  const [gone, setGone] = useState(false);
  const [removed, setRemoved] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    const build = () => {
      const k = read();
      const calls = Object.values(k.choices);
      const captured = calls.filter((x) => x === "captured").length;
      const mins = Math.max(1, Math.round((Date.now() - k.start) / 60000));
      setType(k.top ? k.top.profileType : "Unranked reader");
      setRows([
        [
          "Top meal",
          k.top ? `${k.top.name} (${k.topScore.toFixed(1)})` : "None ranked",
        ],
        [
          "Judgments",
          calls.length
            ? `${captured} of ${calls.length} called captured`
            : "None made",
        ],
        [
          "Apps viewed",
          k.apps.size
            ? [...k.apps].slice(0, 3).join(", ") +
              (k.apps.size > 3 ? ` +${k.apps.size - 3}` : "")
            : "None",
        ],
        ["Time here", mins + (mins === 1 ? " minute" : " minutes")],
      ]);
    };
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && build()),
      { threshold: 0.2 },
    );
    if (sectionRef.current) io.observe(sectionRef.current);
    return () => io.disconnect();
  }, [read]);

  const del = (e: React.MouseEvent<HTMLButtonElement>) => {
    confetti(e.currentTarget, 120);
    setGone(true);
    setTimeout(() => setRemoved(true), prefersReducedMotion() ? 0 : 300);
    setMsg("Deleted! The page let it go, and you still have the parts that mattered.");
  };

  return (
    <section id="profile" className="reveal" ref={sectionRef}>
      <Deco
        icon="star"
        top="3rem"
        left="calc(50% - 30rem)"
        rotate={14}
        size={60}
      />
      <Deco icon="spark" top="12rem" right="calc(50% - 28rem)" size={44} />
      <div className="col">
        <p className="say">Here’s the version of you this page kept.</p>
        <div className={gone ? "profile gone" : "profile"} hidden={removed}>
          <div className="top">
            <Slot refId="profile-avatar" as="div" className="avatar" />
            <div>
              <div className="type">{type}</div>
              <div style={{ fontSize: ".85rem", color: "#56607A" }}>
                Profile built while you read
              </div>
            </div>
          </div>
          <dl>
            {rows.map(([dt, dd]) => (
              <div key={dt} style={{ display: "contents" }}>
                <dt>{dt}</dt>
                <dd>{dd}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="profile-actions" hidden={gone}>
          <button
            className="btn primary"
            onClick={(e) => {
              confetti(e.currentTarget, 120);
              setMsg("Saved! It’s yours to look back on whenever you like.");
            }}
          >
            Keep my profile
          </button>
          <button className="btn" onClick={del}>
            Delete it
          </button>
        </div>
        {msg && <p style={{ marginTop: "1.25rem" }}>{msg}</p>}
      </div>
    </section>
  );
}
