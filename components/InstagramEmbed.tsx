"use client";

import Script from "next/script";
import { useEffect } from "react";

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } };
  }
}

/** Instagram's official embed: a blockquote that embed.js turns into the post's iframe. */
export default function InstagramEmbed({ url }: { url: string }) {
  // If embed.js is already on the page (e.g. after client navigation), ask it to process this blockquote.
  useEffect(() => {
    window.instgrm?.Embeds.process();
  }, [url]);

  return (
    <div className="reel">
      <blockquote className="instagram-media" data-instgrm-permalink={url} data-instgrm-version="14">
        <a href={url} target="_blank" rel="noopener">
          View this reel on Instagram
        </a>
      </blockquote>
      <Script src="https://www.instagram.com/embed.js" strategy="lazyOnload" onLoad={() => window.instgrm?.Embeds.process()} />
    </div>
  );
}
