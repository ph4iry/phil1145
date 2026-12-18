import { DecoSprite, Deco } from "@/components/Decos";
import { Slot } from "@/components/RefImage";
import { Cite } from "@/components/Cite";
import { ReaderProvider } from "@/components/ReaderState";
import RankingHero from "@/components/RankingHero";
import Argue from "@/components/Argue";
import FeltCard from "@/components/FeltCard";
import AppCarousel from "@/components/AppCarousel";
import Interview from "@/components/Interview";
import Annotated from "@/components/Annotated";
import Scenarios from "@/components/Scenarios";
import Profile from "@/components/Profile";
import InstagramEmbed from "@/components/InstagramEmbed";

const diary: [string, string][] = [
  ["Mar 2", "★★★★"], ["Mar 5", "★★★"], ["Mar 9", "★★★★½"], ["Mar 14", "★★"],
  ["Mar 18", "★★★½"], ["Mar 21", "★★★★"], ["Mar 27", "★★★"], ["Apr 1", "★★★★★"],
  ["Apr 4", "★★½"], ["Apr 10", "★★★★"], ["Apr 12", "★★★"], ["Apr 19", "★★★★"],
];

export default function Home() {
  return (
    <ReaderProvider>
      <DecoSprite />

      {/* Opening: the ranking trap */}
      <RankingHero />

      <div className="band">
        <Slot refId="band-1" />
      </div>

      <section id="name">
        <div className="wide">
          <Argue />
        </div>
        <div className="col">
          <p>
            Nguyen expands this idea in his 2026 book{" "}
            <Cite to="theScore">
              <em>The Score</em>
            </Cite>
            , which follows scoring systems from Twitter
            into step counts, streaks, and everyday life.
          </p>
        </div>
      </section>

      <div className="band pair2">
        <Slot refId="band-2-left" />
        <Slot refId="band-2-right" />
      </div>

      <section id="private">
        <Deco icon="note" top="4rem" right="calc(50% - 30rem)" rotate={10} />
        <Deco icon="vinyl" top="15rem" left="calc(50% - 31rem)" size={70} />
        <div className="col">
          <p className="say">Hobby apps play two games at once.</p>
          <p>
            <Cite to="superfan">Superfan</Cite> and <Cite to="lastfm">Last.fm</Cite> are hobby apps: small rooms built around one pastime, each combining a personal log, a
            score, and a friend feed. That combination means they gamify twice.
          </p>
          <div className="layers">
            <div className="layer">
              <span className="tag">Layer 1: score the hobby</span>
              <p>Plays, minutes, ratings. Like a Fitbit counting steps, the app turns listening into a number.</p>
            </div>
            <div className="layer">
              <span className="tag">Layer 2: score the scores</span>
              <p>
                Weekly rankings, crowns, “least mainstream.” Like Twitter counting likes, the app turns your numbers into
                a contest with friends.
              </p>
            </div>
          </div>
          <p style={{ marginTop: "2rem" }}>Switch the card between how it felt and what the app kept.</p>
        </div>
        <div className="wide">
          <div className="trio solo">
            <FeltCard
              feltRef="card-1-felt"
              trackedRef="card-1-tracked"
              felt="Lucy Bedroque's “c” was the song I kept on loop while grinding through algorithms homework. I told a friend so, and they reacted. That was the whole exchange."
              score="173"
              meta="Superfan recap preview. Lucy Bedroque plays this week, posted to the group chat, where a friend replied “wow.”"
            />
          </div>
        </div>
        <div className="col">
          <AppCarousel />
        </div>
      </section>

      <section id="davis">
        <Deco icon="star" top="4rem" left="calc(50% - 30rem)" rotate={-8} size={50} />
        <div className="col">
          <p className="say">It isn’t just willpower.</p>
          <p>
            You could say no one forces anyone to chase a number.{" "}
            <Cite to="howArtifactsAfford">Jenny Davis’s account of affordances</Cite> answers that.
            Artifacts don’t just allow actions; they can <em>demand</em>, <em>encourage</em>, <em>discourage</em>, or{" "}
            <em>request</em> them, and each layer pulls in its own way.
          </p>
        </div>
        <Annotated />
      </section>

      <section id="overboard">
        <Deco icon="spark" top="6rem" left="calc(50% - 26rem)" size={40} rotate={15} />
        <Deco icon="star" top="16rem" right="calc(50% - 25rem)" size={44} rotate={12} />
        <div className="col">
          <p className="say center">Some people take it further.</p>
          <InstagramEmbed url="https://www.instagram.com/reel/ChlP4EOjN0S/" />
          <p className="reel-link">
            <a href="https://www.instagram.com/reel/ChlP4EOjN0S/" target="_blank" rel="noopener">
              Open on Instagram
            </a>
          </p>
        </div>
      </section>

      <section id="interview">
        <Deco icon="ticket" top="4rem" right="calc(50% - 31rem)" rotate={-14} size={70} />
        <div className="col">
          <p className="say center">Then I asked someone outside my music bubble.</p>
        </div>
        <Interview />
      </section>


      <section id="memory">
        <Deco icon="ticket" top="5rem" left="calc(50% - 31rem)" rotate={12} size={66} />
        <Deco icon="spark" top="20rem" right="calc(50% - 30rem)" size={42} />
        <div className="col">
          <p className="say">These apps also remember for you.</p>
          <p>
            Letterboxd arranges every film you’ve seen by the day you watched it. Goodreads keeps every book, Last.fm
            every song, Beli every restaurant. In{" "}
            <Cite to="technopoly">
              Postman’s retelling of the <em>Phaedrus</em>
            </Cite>
            , King Thamus warns that
            writing will make people stop exercising their memories. <Cite to="internetOfUs">Lynch notes</Cite> that we trust what we find online by
            default, the way we trust our eyes and our memory. A profile asks for that same trust about your own past.
          </p>
          <div className="diary" aria-hidden="true">
            {diary.map(([date, stars], i) => {
              const id = `diary-${String(i + 1).padStart(2, "0")}`;
              return (
                <figure key={id}>
                  <Slot refId={id} as="div" />
                  <figcaption>
                    <span>{date}</span>
                    <span>{stars}</span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
          <p>
            The record keeps the date and the stars. Whatever made the film matter, it doesn’t keep, and since you no
            longer need to remember, you might not either.
          </p>
        </div>
      </section>

      <section id="backlash">
        <Deco icon="vinyl" top="3rem" right="calc(50% - 31rem)" size={72} rotate={-6} />
        <div className="wide">
          <div className="col" style={{ padding: 0 }}>
            <p className="say">Some people want out entirely.</p>
            <p>
              Not everyone plays along. One anonymous music fan put up a protest page against rating sites like Rate
              Your Music and Album of the Year, and against the scoreboard culture that grew around them. The page says
              it has nothing to do with the sites themselves; it is one person’s rant, and an angry one.
            </p>
          </div>
          <div className="backlash">
            <Slot refId="backlash-1" />
            <div>
              <ul className="backlash-points">
                <li>
                  Rating sites, the author argues, have turned online music communities into an echo chamber, where
                  newcomers absorb the top-rated canon and everyone ends up posting the same hundred albums.
                </li>
                <li>
                  The backlash to that sameness is its own contest: people racing to be more niche than each other and
                  gatekeeping their playlists.
                </li>
                <li>
                  The result is fear. People stop admitting they love albums that aren’t rated highly or obscure enough.
                </li>
              </ul>
              <p className="backlash-quote">
                It “makes people turn off their scrobblers when listening to something they consider embarrassing.”
              </p>
              <p>
                That last detail is the archive problem exactly: people change what they do so the record looks right.
                The author’s fix is the same one this project lands on, taken all the way. Stop using the sites, and
                share music with friends who care what you like.
              </p>
              <a
                href="https://web.archive.org/web/20261104172521/https://rateyourmusic.org/"
                target="_blank"
                rel="noopener"
              >
                Read the archived page
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="games">
        <Deco icon="trophy" top="4rem" right="calc(50% - 30rem)" rotate={10} size={68} />
        <div className="col">
          <p className="say">But games are good.</p>
          <p>
            The strongest objection: these apps get people running, exploring, and connecting. Nguyen and his coauthors{" "}
            <Cite to="twitterGamifies">treat games as an art form</Cite> in their own right. So scoring can’t be the problem.
          </p>
          <p>
            Agreed. The difference is the player’s relationship to the score. Two tests: <strong>who set the goal</strong>
            , and <strong>can you step outside the game?</strong> Try them on four people.
          </p>
          <Scenarios />
        </div>
      </section>

      <div className="band">
        <Slot refId="band-3" />
      </div>

      <section id="archive">
        <div className="col">
          <p className="say">Is choosing your own goal enough?</p>
          <p>
            On the first layer, you can at least set the goal. On Goodreads you pick your own yearly reading target. Yet{" "}
            <Cite to="readingChallenges">a 2026 study of 37.8 million books finished by more than 610,000 readers</Cite>{" "}
            found that the books people finished in December got shorter
            once the challenge existed, and shorter still as December 31 approached.{" "}
            <span className="hit">The goal was theirs. The count still decided what they read.</span>
          </p>
          <p>
            On the second layer, you can’t write the game at all. Whether you wear an artist’s crown depends on how much
            your friends play them. Whether you’re “least mainstream” depends on what everyone else streamed that week.
            No one can author a score computed from other people.
          </p>
        </div>
      </section>

      <Profile />

      <section id="essay">
        <Deco icon="note" top="4rem" right="calc(50% - 30rem)" rotate={-12} size={52} />
        <div className="wide">
          <h2 className="say" style={{ maxWidth: "40rem", marginLeft: "auto", marginRight: "auto" }}>
            Read the companion essay.
          </h2>
          {/* Put the PDF at public/essay.pdf */}
          <a className="doc" href="/essay.pdf" target="_blank" rel="noopener" aria-label="Open the full essay as a PDF">
            <article className="essay doc-page" aria-hidden="true">
              <p className="mla-run">Sanon 1</p>
              <p className="mla-head">
                Phaedra Sanon
                <br />
                Professor Michael Pope
                <br />
                PHIL 1145: Technology and Human Values
                <br />
                18 December 2026
              </p>
              <h1>Live, Laugh, Post: Meta-gamification by means of hobby apps</h1>
              <h2>Introduction</h2>
              <p>
                Every week, my friends and I share what we have been listening to on Superfan, an app where we also
                keep track of the concerts we go to, and every week the app ranks us by different categories. Our group
                ranking, “NEU Music Shuffle,” compares our genres and artists and sorts us into categories like “saddest
                songs,” “life of the party,” “least mainstream,” and “most mainstream,” along with a top three by minutes
                played. The same friends share a Discord server with .fmbot, a bot that reads our Last.fm scrobbles and
                ranks us by how much we have played any given artist. Whoever has streamed an artist the most, all time,
                wears that artist’s crown. Listening to music used to be one of the most private things I did. Now, it
                arrives already compared, labeled, and ranked against my friends, and loving an artist has become
                something I can win or lose. The apps only value minutes streamed, not really what a song meant to me.
              </p>
              <p>
                Apps like Superfan, Last.fm, Letterboxd, and Beli now route private, lived activities through a scored
                and public feed, and they are booming: according to the Boston Globe, Beli alone grew from about 200,000
                monthly users to 1.1 million in under two years (Ryan). I argue that these hobby apps push their users
                toward what C. Thi Nguyen, Meica Magnani, and Susan Kennedy call <em>value capture</em>, but in a form
                their account does not fully anticipate. These apps gamify twice. They first turn an intrinsically
                valuable activity into a score, and then they add a layer of social approval on top, so that the scores
                themselves are compared, ranked, and shown to friends. In effect, they gamify the gamification. Because
                they also keep a permanent archive of our tastes, they reshape not only what we do but what we remember
                valuing, and that exposes a gap in the authors’ diagnosis: taking authorship of our goals is not enough
                to protect us.
              </p>
              <p>
                This essay accompanies my website, <em>Live, Laugh, Post</em>, which makes the same argument through
                interaction. Rather than repeat the site, the sections below follow it in order, explaining what each
                part asks the reader to do and what that part contributes to the argument.
              </p>
            </article>
            <span className="btn doc-open">Read the full essay (PDF)</span>
          </a>
        </div>
      </section>

      <footer>
        <div className="col">
          <a href="#top" style={{ color: "inherit" }}>
            Back to the start
          </a>
        </div>
      </footer>
    </ReaderProvider>
  );
}
