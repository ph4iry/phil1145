import type { CSSProperties } from "react";

/** Inline SVG sprite for the floating doodles. Render once per page. */
export function DecoSprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <symbol id="d-star" viewBox="0 0 64 64"><polygon points="32,6 39.6,23.5 58,25 44,37.5 48.2,56 32,46.3 15.8,56 20,37.5 6,25 24.4,23.5" fill="#FFD23F" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" /></symbol>
      <symbol id="d-spark" viewBox="0 0 64 64"><path d="M32 4C34 22 42 30 60 32C42 34 34 42 32 60C30 42 22 34 4 32C22 30 30 22 32 4Z" fill="#FF4A3D" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" /></symbol>
      <symbol id="d-note" viewBox="0 0 64 64"><path d="M25 46V14L51 8V40" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /><ellipse cx="18" cy="47" rx="8" ry="6" fill="#4C7DFF" stroke="currentColor" strokeWidth="3" /><ellipse cx="44" cy="41" rx="8" ry="6" fill="#4C7DFF" stroke="currentColor" strokeWidth="3" /></symbol>
      <symbol id="d-bowl" viewBox="0 0 64 64"><path d="M38 30L54 8M44 30L58 12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /><path d="M8 30H56C56 44 46 54 32 54C18 54 8 44 8 30Z" fill="#FF8FAB" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" /><path d="M15 30C19 23 25 23 29 30M29 30C33 23 39 23 43 30" fill="none" stroke="currentColor" strokeWidth="2.5" /></symbol>
      <symbol id="d-vinyl" viewBox="0 0 64 64"><circle cx="32" cy="32" r="26" fill="#2B3555" stroke="currentColor" strokeWidth="3" /><circle cx="32" cy="32" r="18" fill="none" stroke="#7C8BB0" strokeWidth="1.5" /><circle cx="32" cy="32" r="9" fill="#FF4A3D" /><circle cx="32" cy="32" r="2.2" fill="#fff" /></symbol>
      <symbol id="d-ticket" viewBox="0 0 64 64"><path d="M6 18H58V28A4 4 0 0 0 58 36V46H6V36A4 4 0 0 0 6 28Z" fill="#FFD23F" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" /><path d="M22 20V44" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" /></symbol>
      <symbol id="d-trophy" viewBox="0 0 64 64"><path d="M20 14H12C12 22 16 26 21 27M44 14H52C52 22 48 26 43 27" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /><path d="M20 10H44V24C44 32 38 38 32 38C26 38 20 32 20 24Z" fill="#FFD23F" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" /><path d="M32 38V46M24 46H40L42 54H22Z" fill="#FFD23F" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" /></symbol>
      <symbol id="d-fork" viewBox="0 0 64 64"><path d="M20 8V24C20 30 26 30 26 24V8M23 8V22M23 30V56" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /><path d="M42 8C50 14 50 30 42 32V56" fill="#3BB273" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></symbol>
    </svg>
  );
}

type DecoProps = {
  icon: "star" | "spark" | "note" | "bowl" | "vinyl" | "ticket" | "trophy" | "fork";
  keep?: boolean;
  top?: string;
  left?: string;
  right?: string;
  size?: number;
  rotate?: number;
};

export function Deco({ icon, keep, top, left, right, size, rotate }: DecoProps) {
  const style = { top, left, right } as CSSProperties & Record<string, string>;
  if (size) style["--s"] = `${size}px`;
  if (rotate) style["--r"] = `${rotate}deg`;
  return (
    <svg className={keep ? "deco keep" : "deco"} style={style} aria-hidden="true">
      <use href={`#d-${icon}`} />
    </svg>
  );
}
