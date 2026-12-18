"use client";

import { useEffect, useRef, useState, type CSSProperties, type ElementType } from "react";
import images from "@/data/images.json";

/** fit "contain" shows the whole image on a white tile (for logos) instead of cropping it. */
type Slot = { src: string; note?: string; caption?: string; fit?: "cover" | "contain" };
const map = images as Record<string, Slot>;

/** Path in /public for a reference id, or undefined if the slot has no image yet. */
export function srcFor(refId: string): string | undefined {
  const src = map[refId]?.src?.trim();
  return src ? src : undefined;
}

/**
 * An <img> bound to a slot in data/images.json.
 * The alt text is always the reference id, so a slot that is unmapped or
 * whose file fails to load shows its id instead of a picture.
 */
export function RefImg({ refId, className }: { refId: string; className?: string }) {
  const src = srcFor(refId);
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  // The image can fail before React hydrates and attaches onError.
  useEffect(() => {
    const img = ref.current;
    if (img && src && img.complete && img.naturalWidth === 0) setFailed(true);
  }, [src]);

  const loaded = !!src && !failed;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={loaded ? src : undefined}
      alt={refId}
      data-ref={refId}
      className={[className, loaded ? null : "missing", loaded && map[refId]?.fit === "contain" ? "contain" : null]
        .filter(Boolean)
        .join(" ")}
      onError={() => setFailed(true)}
    />
  );
}

/** A placeholder frame (.ph) holding one referenced image, plus its caption from images.json if it has one. */
export function Slot({
  refId,
  className,
  style,
  as: Tag = "figure",
}: {
  refId: string;
  className?: string;
  style?: CSSProperties;
  as?: ElementType;
}) {
  const frame = (
    <Tag className={["ph", className].filter(Boolean).join(" ")} style={style}>
      <RefImg refId={refId} />
    </Tag>
  );
  const caption = map[refId]?.caption?.trim();
  if (!caption) return frame;
  return (
    <figure className="slot-fig">
      {frame}
      <figcaption className="slot-cap">{caption}</figcaption>
    </figure>
  );
}
