import type { ReactNode } from "react";

/** Sources cited on the page, so each link is defined once. */
export const sources = {
  twitterGamifies: "https://mit-serc.pubpub.org/pub/twitter-conversation",
  theScore: "https://penguinrandomhouse.com/books/735252/the-score-by-c-thi-nguyen",
  howArtifactsAfford: "https://doi.org/10.7551/mitpress/11967.001.0001",
  technopoly: "https://www.penguinrandomhouse.com/books/132784/technopoly-by-neil-postman/",
  internetOfUs: "https://wwnorton.co.uk/books/9780871406613-the-internet-of-us",
  readingChallenges: "https://arxiv.org/abs/2612.03133",
  superfan: "https://www.superfan.social/about",
  nicheApps: "https://www.bostonglobe.com/2025/11/01/business/strava-letterboxd-niche-social-media/",
  lastfm: "https://www.last.fm",
} as const;

/** An inline, underlined citation link, article style. Opens in a new tab. */
export function Cite({ to, children }: { to: keyof typeof sources; children: ReactNode }) {
  return (
    <a className="cite" href={sources[to]} target="_blank" rel="noopener">
      {children}
    </a>
  );
}
