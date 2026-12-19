"use client";

import { useState } from "react";
import { RefImg } from "./RefImage";
import { useReader } from "./ReaderState";

/* Each app's icon is the image slot named by refId in data/images.json. */
const apps = [
  { name: "Letterboxd", refId: "app-icon-01", does: "A diary for films. Log what you watch, rate it in half-stars, write reviews, and keep a watchlist.", tracks: "films watched, star ratings, dates" },
  { name: "Strava", refId: "app-icon-02", does: "Record runs and rides, then share them with friends who give kudos. Segments rank you against everyone on the same stretch.", tracks: "pace, distance, kudos, segment ranks" },
  { name: "Beli", refId: "app-icon-03", does: "Rank restaurants by comparing each one to places you’ve been. The app turns your rankings into scores out of 10.", tracks: "places ranked, scores, your rank among friends" },
  { name: "Airbuds / Tuneismo", refId: "app-icon-04", does: "See what friends are listening to in real time and react to it. Listening becomes something you share as it happens.", tracks: "what you play, reactions" },
  { name: "Goodreads", refId: "app-icon-05", does: "Shelve books as read or want-to-read, rate and review them, and set a yearly reading challenge.", tracks: "books read, star ratings, yearly count" },
  { name: "MyAnimeList / AniList", refId: "app-icon-06", does: "Track every anime and manga you watch or read, episode by episode, and score each one.", tracks: "episodes, scores, total days watched" },
  { name: "Rate Your Music", refId: "app-icon-07", does: "A huge music catalog where users rate albums and build lists. Ratings feed community charts.", tracks: "albums rated, star ratings, lists" },
  { name: "Album of the Year", refId: "app-icon-08", does: "Compare critic and user scores for new albums, and rate records yourself on a 100-point scale.", tracks: "album scores, user ratings" },
  { name: "Last.fm", refId: "app-icon-09", does: "Scrobbles every song you play across apps and turns your listening into charts of top artists and tracks.", tracks: "every play, top artists, listening stats" },
  { name: "Untappd", refId: "app-icon-10", does: "Check in each beer you drink, rate it, and earn badges for styles, breweries, and venues.", tracks: "check-ins, ratings, badges" },
  { name: "AllTrails", refId: "app-icon-11", does: "Find hikes, record your route, and mark trails as completed. Reviews and photos come from other hikers.", tracks: "trails completed, distance, elevation" },
  { name: "Steam profiles", refId: "app-icon-12", does: "A public gaming profile showing your library, hours played, achievements, and profile level.", tracks: "hours played, achievements, level" },
  { name: "Fragrantica", refId: "app-icon-13", does: "A fragrance encyclopedia where you mark perfumes you have, had, or want, and vote on notes and longevity.", tracks: "your collection, wishlists, votes" },
];
type App = (typeof apps)[number];

export default function AppCarousel() {
  const { addApp } = useReader();
  const [active, setActive] = useState<App | null>(null);
  const showApp = (a: App) => {
    addApp(a.name);
    setActive(a);
  };

  return (
    <div className="apps" aria-label="Tracker apps">
      <p style={{ marginBottom: ".5rem" }}>In doing research for this project, I wanted to find as many apps as possible that fit my criteria of &ldquo;hobby apps&rdquo;. Here are a few examples!</p>
      <div className="marquee">
        <ul className="track">
          {/* Two identical runs make the marquee loop seamlessly; the copy is hidden from assistive tech. */}
          {[0, 1].map((copy) =>
            apps.map((a) => (
              <li key={copy + a.name} aria-hidden={copy ? true : undefined}>
                <button
                  className="app"
                  aria-pressed={active?.name === a.name}
                  tabIndex={copy ? -1 : undefined}
                  onMouseEnter={() => showApp(a)}
                  onFocus={() => showApp(a)}
                  onClick={() => showApp(a)}
                >
                  <span className="icon">
                    <RefImg refId={a.refId} />
                  </span>
                  <span>{a.name}</span>
                </button>
              </li>
            )),
          )}
        </ul>
      </div>
      <div className="app-sum" aria-live="polite">
        {active ? (
          <>
            <h4>{active.name}</h4>
            <p>{active.does}</p>
            <span className="tracks">What does it track? <span style={{ fontStyle: "italic" }}>{active.tracks}</span></span>
          </>
        ) : (
          <>
            <h4>Pick an app</h4>
            <p>Each one turns a corner of taste or experience into a profile you can score and show.</p>
          </>
        )}
      </div>
    </div>
  );
}
