"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";

export type Meal = {
  name: string;
  detail: string;
  refId: string;
  /** Profile title the reader gets if this meal ranks first. */
  profileType: string;
  /** Badge you'd wear on the friends leaderboard if this meal ranks first. */
  badge: string;
  /** What the meal meant, for the argument card: "<memory> is now a 8.0." Set on one meal only. */
  memory?: string;
};

/** What the page "keeps" about the reader; shown back to them in the profile. */
export type Kept = {
  top: Meal | null;
  topScore: number;
  choices: Record<number, string>;
  apps: Set<string>;
  start: number;
};

type Ctx = {
  /** Read the current record (call from handlers/effects, not render). */
  read: () => Kept;
  setTop: (meal: Meal, score: number) => void;
  addApp: (name: string) => void;
  setChoice: (i: number, choice: string) => void;
  scoreExample: string;
  setScoreExample: (s: string) => void;
};

const ReaderContext = createContext<Ctx | null>(null);

export function ReaderProvider({ children }: { children: ReactNode }) {
  const kept = useRef<Kept>({ top: null, topScore: 0, choices: {}, apps: new Set(), start: 0 });
  const [scoreExample, setScoreExample] = useState("Your meals now have scores out of ten.");
  useEffect(() => {
    kept.current.start = Date.now();
  }, []);
  const [api] = useState(() => ({
    read: () => kept.current,
    setTop: (meal: Meal, score: number) => {
      kept.current.top = meal;
      kept.current.topScore = score;
    },
    addApp: (name: string) => {
      kept.current.apps.add(name);
    },
    setChoice: (i: number, choice: string) => {
      kept.current.choices[i] = choice;
    },
  }));
  return (
    <ReaderContext.Provider value={{ ...api, scoreExample, setScoreExample }}>{children}</ReaderContext.Provider>
  );
}

export function useReader() {
  const ctx = useContext(ReaderContext);
  if (!ctx) throw new Error("useReader must be used inside <ReaderProvider>");
  return ctx;
}

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
