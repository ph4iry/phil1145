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

      <section id="name">
        <div className="wide">
          <Argue />
        </div>
        <div className="col">
          <p>
            For more information about it, Nguyen expands this idea in his 2026 book{" "}
            <Cite to="theScore">
              <em>The Score</em>
            </Cite>
            , which follows scoring systems from Twitter
            into step counts, streaks, and everyday life.
          </p>
          <p>Let&rsquo;s explore the implications of this dual-layered approach and how it shapes our relationship with technology and each other. I&rsquo;ll use music as a primary framework for my analysis, as an avid Superfan/Airbuds/Last.fm/Stats.fm (yeah, the list goes on) user.</p>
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
            <Cite to="superfan">Superfan</Cite> and <Cite to="lastfm">Last.fm</Cite> are what I’m going to call hobby apps: small rooms built around one pastime, each combining a personal log, some insight related to a score or rating, and a friend feed. I argue that these apps create a dual-layered, or for short, a “meta” gamification.
          </p>
          <div className="layers">
            <div className="layer">
              <span className="tag">Layer 1: score the hobby</span>
              <p>Plays, minutes, ratings. Like a Fitbit counting steps, the app turns listening into a number. It’s easy to understand and track.</p>
            </div>
            <div className="layer">
              <span className="tag">Layer 2: score the scores</span>
              <p>
                Weekly rankings, crowns, “least mainstream,” even things like Spotify Wrapped. It works like likes on Twitter: the second layer turns your numbers into
                a contest with friends.
              </p>
            </div>
          </div>
        </div>
        <div className="wide">
          <div className="trio solo">
            <FeltCard
              feltRef="card-1-felt"
              trackedRef="card-1-tracked"
              felt="Lucy Bedroque’s “c” was the album I kept on loop while grinding through algorithms homework. I told my friends in the group chat, but why’d I need to?"
              score="173"
              meta="My friend got a notification previewing the weekly recap. I forgot my listening was even tracked! Lots of Lucy Bedroque plays that week, which surprised my circle a lot."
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
          <p className="say">But I mean, no one forces you. The app just nudges.</p>
          <p>
            So why chase the number at all?{" "}
            <Cite to="howArtifactsAfford">Jenny Davis’s account of affordances</Cite> answers that.
            <br /><br />
            An artifact can afford an action in six ways: it can <em>request</em> it, <em>demand</em> it,{" "}
            <em>encourage</em> it, <em>discourage</em> it, <em>refuse</em> it, or simply <em>allow</em> it. Each
            layer pulls in its own way.
          </p>
        </div>
        <Annotated />
      </section>

      <section id="interview">
        <Deco icon="ticket" top="4rem" right="calc(50% - 31rem)" rotate={-14} size={70} />
        <div className="col">
          <p className="say center">So, I asked a friend about their experience outside the music bubble.</p>
        </div>
        <Interview />
      </section>


      <section id="memory">
        <Deco icon="ticket" top="5rem" left="calc(50% - 31rem)" rotate={12} size={66} />
        <Deco icon="spark" top="20rem" right="calc(50% - 30rem)" size={42} />
        <div className="col">
          <p className="say">These apps remember your memories for you.</p>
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
            The record keeps the date and the stars. Whatever made the film matter is optional to keep, and the detailed experience that made it meaningful remains with the user.
          </p>
        </div>
      </section>

      <section id="backlash">
        <Deco icon="vinyl" top="3rem" right="calc(50% - 31rem)" size={72} rotate={-6} />
        <div className="wide">
          <div className="col" style={{ padding: 0 }}>
            <p className="say">But amid the hype, some users want out entirely.</p>
            <p>
              One anonymous music fan put up a protest page against rating sites like Rate
              Your Music and Album of the Year, and against the scoreboard culture that grew around them.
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
                I agree with the author’s fix: stop using the sites, and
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
          <p className="say">&ldquo;I raise you a challenge: games are good. And fun!&rdquo;</p>
          <p>
            The strongest objection is that gamification helps. Superfan gives my friends and me a weekly reason to
            share music, and Eric says Beli has helped him find new restaurants. Nguyen and his coauthors{" "}
            <Cite to="twitterGamifies">treat games as an art form</Cite> in their own right, and they concede that
            gamification can be fine when an activity has a naturally simple target, like learning a language. Users
            even <Cite to="nicheApps">describe these small apps as more positive than Instagram or Facebook</Cite>. So
            maybe scoring isn’t the problem.
          </p>
          <p>
            My reply is that listening isn’t language learning. A language has a simple target: you learn the words or
            you don’t. Listening doesn’t.{" "}
            <span className="hit">
              Its value lies in the mood, the memory, and the people, none of which minutes played can record.
            </span>{" "}
            So the question isn’t whether scores are bad, but whether a given score is still a game you’re playing or a
            game that’s playing you.
          </p>
          <p>
            Nguyen et al gives two tests for telling them apart. The first is <strong>authorship</strong>: who set the
            goal? The authors object that Twitter’s metrics come prefabricated and can’t be adjusted to our purposes.
            The second is <strong>exit</strong>: can you step outside the game? A game ends, but a hobby app’s history
            never does, and no crown is ever settled.
          </p>
          <p>Try both tests on four listeners:</p>
          <Scenarios />
          <p>
            The authors also describe a way to escape capture even inside the game: the <em>value-independent</em>{" "}
            user, who treats scores as data rather than goals. Eric shows that such users exist, at least on the second
            layer. He has never picked a restaurant because of how it would affect his list. The next section asks
            whether authorship and value-independence are enough.
          </p>
        </div>
      </section>

      <section id="archive">
        <Deco icon="star" top="5rem" left="calc(50% - 31rem)" rotate={-10} size={52} />
        <div className="col">
          <p className="say">So is choosing your own goal enough?</p>
          <p>
            Nguyen, Magnani, and Kennedy’s answer to value capture rests on <strong>authorship</strong>. Their worry is
            about metrics someone else designed: Twitter’s likes come prefabricated, and you can’t adjust them to your
            own purposes. So a goal you set for yourself should protect you.{" "}
            <span className="hit">Hobby apps break that answer on both layers, and their archives break it a third way.</span>
          </p>
          <p>
            Start with the second layer, where authorship is impossible by design. Whether I wear an artist’s crown
            depends on how much my friends play them. Whether I’m “least mainstream” depends on what everyone else
            streamed that week. No one can author a score computed from other people’s behavior, so on this layer the
            remedy has nothing to hold on to.
          </p>
          <p>
            On the first layer, authorship is possible but still falls short. On Goodreads you pick your own yearly
            reading target. Yet{" "}
            <Cite to="readingChallenges">a 2026 study of 37.8 million books finished by more than 610,000 readers</Cite>{" "}
            found that the books people finished in December got shorter once the challenge existed, and shorter still
            as December 31 approached. The goal was theirs. The count still decided what they read.
          </p>
          <p>
            The authors could reply that readers only chose the number, while Goodreads chose what counts as one: a
            150-page book and a 900-page book are both “one book.” That’s fair, and the study can’t settle it. But{" "}
            <Cite to="technopoly">Postman’s Thamus</Cite> points to the deeper problem. His worry was never about who
            would do the writing, but that people would write at all, because a technology’s uses follow from its form.
            A counter invites counting, whoever sets the target.
          </p>
          <p>
            The archive makes even value-independence harder to keep. Eric is value-independent on the second layer,
            but the first layer takes effect anyway. A Twitter user can still judge for themselves whether a tweet did
            its job, but a log of your own experiences slowly becomes your main way back to them, and a record we
            consult like memory is a record we trust like memory. Eric already treats Beli as the record of where he
            has eaten, and he would go back to rank a meal he forgot, just so the record stays complete. On its own,
            that might just be good record-keeping. Alongside the Goodreads data, though, it suggests the count shapes
            the habit even when the contest doesn’t.
          </p>
          <p>
            So the remedy has a gap. Authorship helps on the first layer but can’t reach the second, and
            value-independence wears down once the score has become the archive. The gap isn’t that the authors missed
            exit. It’s that authorship fails on both layers, so exit, which they treat as a feature of games rather
            than a remedy, has to carry the whole weight.{" "}
            <strong>What matters most is exit:</strong> being able to step outside the game on both layers.
            It’s perfectly fine to turn off rankings and public defaults, letting some favorite artists go uncrowned, and keep some
            songs and meals out of the record on purpose. And because the archive does memory’s work, exit also means
            keeping some of the record yourself: remembering a night without checking what the app logged.
          </p>
          <p>So here we are! I end your journey on this site with a choice for you to make: the exit.</p>
        </div>
      </section>

      <Profile />

      <section id="ending">
        <Deco icon="ticket" top="3.5rem" right="calc(50% - 30rem)" rotate={12} size={64} />
        <Deco icon="note" top="12rem" left="calc(50% - 29rem)" rotate={-10} size={44} />
        <div className="col">
          <p className="say">Before you go:</p>
          <p>
            When I think back to the concerts my friends and I have logged together, I remember the people, the songs,
            and the nights themselves. I could not tell you where I placed in any week’s ranking. I could maybe sift for
            a screenshot of proof of “most niche” for the week, but I remember much more vividly the tinnitus I had to
            deal with for the days after.
          </p>
        </div>
      </section>

      <section id="essay">
        <Deco icon="note" top="4rem" right="calc(50% - 30rem)" rotate={-12} size={52} />
        <div className="wide">
          <h2 className="say" style={{ maxWidth: "40rem", marginLeft: "auto", marginRight: "auto" }}>
            Read the companion essay.
          </h2>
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
              <h1>Live, Laugh, Post: The Meta-Gamification of Hobby Apps</h1>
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
          <h3 id="works-cited-heading" className="works-cited-title">Works Cited</h3>
          <div className="works-cited" role="region" aria-labelledby="works-cited-heading">
            <p>
              Chen, Zihan, and Kaige Gao. “When the Count Becomes the Goal: How Reading Challenges Shift Readers
              Toward Shorter Books.” <em>arXiv</em>, Dec. 2026,{" "}
              <a className="cite" href="https://arxiv.org/abs/2612.03133">arxiv.org/abs/2612.03133</a>.
            </p>
            <p>
              Davis, Jenny L. <em>How Artifacts Afford: The Power and Politics of Everyday Things</em>. MIT Press, 2020.
            </p>
            <p>
              Lynch, Michael Patrick. “Google-Knowing.” <em>The Internet of Us: Knowing More and Understanding Less in
              the Age of Big Data</em>, Liveright, 2016, pp. 21–40.
            </p>
            <p>
              Nguyen, C. Thi, Meica Magnani, and Susan Kennedy. “Twitter Gamifies the Conversation.” <em>MIT Case
              Studies in Social and Ethical Responsibilities of Computing</em>, Winter 2023,{" "}
              <a className="cite" href="https://doi.org/10.21428/2c646de5.d901bfd9">https://doi.org/10.21428/2c646de5.d901bfd9</a>.
            </p>
            <p>
              Postman, Neil. “The Judgment of Thamus.” <em>Technopoly: The Surrender of Culture to Technology</em>,
              Vintage Books, 1993.
            </p>
            <p>
              Ryan, Aidan. “Why Strava, Letterboxd, Beli, and Other Niche Social Media Apps Are Having a Moment.”{" "}
              <em>The Boston Globe</em>, 1 Nov. 2025,{" "}
              <a className="cite" href="https://www.bostonglobe.com/2025/11/01/business/strava-letterboxd-niche-social-media/">
                www.bostonglobe.com/2025/11/01/business/strava-letterboxd-niche-social-media/
              </a>
              .
            </p>
            <p>
              “Untitled Protest Page.” <em>rateyourmusic.org</em>, archived 4 Nov. 2026, Internet Archive Wayback
              Machine,{" "}
              <a className="cite" href="https://web.archive.org/web/20261104172521/https://rateyourmusic.org/">
                web.archive.org/web/20261104172521/https://rateyourmusic.org/
              </a>
              .
            </p>
            <p>
              Zuboff, Shoshana. “You Are Now Remotely Controlled.” <em>The New York Times</em>, 24 Jan. 2020,{" "}
              <a className="cite" href="https://www.nytimes.com/2020/01/24/opinion/sunday/surveillance-capitalism.html">
                www.nytimes.com/2020/01/24/opinion/sunday/surveillance-capitalism.html
              </a>
              .
            </p>
          </div>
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
