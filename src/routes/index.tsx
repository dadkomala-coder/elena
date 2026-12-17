import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

import portrait from "@/assets/elena-portrait.webp.asset.json";
import batman from "@/assets/batman-debate.jpg.asset.json";
import minecraft from "@/assets/minecraft-session.jpg.asset.json";
import { Awards } from "@/components/birthday/Awards";
import { BatmanPoll } from "@/components/birthday/BatmanPoll";
import { Candles } from "@/components/birthday/Candles";
import { HopesForecast } from "@/components/birthday/HopesForecast";
import { Letter } from "@/components/birthday/Letter";
import { StatsReveal } from "@/components/birthday/StatsReveal";

const TITLE = "Happy birthday, Elena — a little corner made for you";
const DESCRIPTION =
  "A little birthday corner made for Elena — full of memories, appreciation, a sealed letter, and a few very important statistics.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  // Fades cards in as they scroll into view.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-seen", "");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal-up").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="elena">
      <header>
        <div className="wrap nav">
          <a className="brand" href="#top">
            A little corner for Elena
          </a>
          <nav className="navlinks">
            <a href="#wrapped">The little stats</a>
            <a href="#moments">Memories</a>
            <a href="#final">A note for you</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero wrap">
          <div className="sun photo">
            <img
              src={portrait.url}
              alt="Elena pulling a face at the camera"
              width={900}
              height={900}
              fetchPriority="high"
            />
            <svg className="crown" viewBox="0 0 100 72" aria-hidden="true">
              <path d="M8 64 L3 18 L27 40 L50 6 L73 40 L97 18 L92 64 Z" />
              <circle cx="3" cy="16" r="5" />
              <circle cx="50" cy="6" r="5.5" />
              <circle cx="97" cy="16" r="5" />
              <rect className="band" x="8" y="56" width="84" height="9" rx="3" />
            </svg>
          </div>
          <div className="flower f1">✿</div>
          <div className="flower f2">✧</div>
          <div className="hero-inner">
            <div className="eyebrow">A small celebration of a very lovely human</div>
            <h1>
              Happy birthday,<em>Elena.</em>
            </h1>
            <p className="lead">
              A little collection of memories, tiny victories, questionable debates, and all the
              good things that make you you. No big speech. Just a little corner of the internet,
              made with care.
            </p>
            <div className="actions">
              <a className="btn" href="#wrapped">
                Come on in ↓
              </a>
              <a className="btn secondary" href="#final">
                Open your letter ✉
              </a>
            </div>
            <Candles />
            <div className="hero-note">TAKE YOUR TIME · THIS CORNER IS YOURS</div>
          </div>
        </section>

        <section id="wrapped">
          <div className="wrap">
            <div className="section-head">
              <div>
                <div className="eyebrow">01 / A tiny appreciation report</div>
                <h2>Elena, in little numbers.</h2>
              </div>
              <p>
                Not a scientific publication. Just a few numbers from the group-chat archive,
                rounded by the Department of Vibes.
              </p>
            </div>
            <StatsReveal />
          </div>
        </section>

        <section id="moments">
          <div className="wrap">
            <div className="section-head">
              <div>
                <div className="eyebrow">02 / The Elena lore</div>
                <h2>Little things worth keeping.</h2>
              </div>
              <p>
                Some memories are big events. Others are just small moments that somehow become
                part of the story.
              </p>
            </div>
            <div className="story">
              <div className="card tint-lav reveal-up">
                <div className="number">THE GOTHAM DEBATE</div>
                <div className="quote">
                  “THAT'S HIS <em>SUPERPOWER.</em>”
                </div>
                <p style={{ marginTop: 18 }}>
                  A spirited defence of Batman's character and origin story. The Dark Knight has
                  many fans, but apparently he has a particularly committed legal department too.
                </p>
                <div>
                  <span className="tag">Justice for the lore</span>
                  <span className="tag">Court adjourned</span>
                </div>
              </div>
              <div className="card visual reveal-up">
                <img
                  src={batman.url}
                  alt="Batman debate screenshot from a shared memory"
                  loading="lazy"
                />
                <p className="caption">Exhibit A · the case for Gotham</p>
              </div>
            </div>
            <BatmanPoll />
            <div className="story">
              <div className="card visual reveal-up">
                <img
                  src={minecraft.url}
                  alt="Minecraft gameplay from a shared session"
                  loading="lazy"
                />
                <p className="caption">Exhibit B · a peaceful blocky afternoon</p>
              </div>
              <div className="card tint-sage reveal-up">
                <div className="number">THE BLOCKY ERA</div>
                <h3>Minecraft diplomacy.</h3>
                <p>
                  Server status, version compatibility, Discord calls, and the eternal question of
                  “when?”. A little coordination, a lot of blocks, and hopefully more sessions to
                  come.
                </p>
                <div>
                  <span className="tag">Multiplayer memories</span>
                  <span className="tag">26.2 supremacy</span>
                </div>
              </div>
            </div>
            <div className="grid" style={{ marginTop: 16 }}>
              <article className="card span4 tint-gold reveal-up">
                <div className="number">THE BOOKWORM MOMENT</div>
                <h3>Two books. One flight.</h3>
                <p>
                  Some people watch the flight tracker. Some people finish an entire reading list.
                  Apparently, you know which option is better.
                </p>
              </article>
              <article className="card span4 tint-pink reveal-up">
                <div className="number">THE MUFFIN OPERATION</div>
                <h3>Twelve muffins. One mission.</h3>
                <p>
                  A school-sale delivery operation with a very clear objective. Logistics, but make
                  it delicious.
                </p>
              </article>
              <article className="card span4 tint-lav reveal-up">
                <div className="number">THE MATHS ARC</div>
                <h3>More capable than you think.</h3>
                <p>
                  For the moments when you can do the thing but somehow convince yourself you
                  cannot. A gentle reminder: give yourself some credit.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="section-head">
              <div>
                <div className="eyebrow">03 / A few things the chat remembers</div>
                <h2>Your kind of iconic.</h2>
              </div>
              <p>Not loud achievements. The everyday things that make a group glad you're there.</p>
            </div>
            <Awards />
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="section-head">
              <div>
                <div className="eyebrow">04 / The timeline, very loosely</div>
                <h2>Little chapters.</h2>
              </div>
              <p>A few snapshots from the ongoing story. There is plenty more to come.</p>
            </div>
            <div className="timeline">
              <div className="moment reveal-up">
                <div className="date">2025</div>
                <div>
                  <h3>The first chapters</h3>
                  <p>
                    New conversations, school-life coordination, games, and the beginning of a
                    collection of inside jokes.
                  </p>
                </div>
              </div>
              <div className="moment reveal-up">
                <div className="date">Late 2025</div>
                <div>
                  <h3>The Batman hearings</h3>
                  <p>
                    Gotham's legal defence department enters the chat. The debate remains
                    unresolved, as all great debates should.
                  </p>
                </div>
              </div>
              <div className="moment reveal-up">
                <div className="date">2026</div>
                <div>
                  <h3>The helpful era, ongoing</h3>
                  <p>
                    Notes, reminders, answers, and little moments of making the group chat a bit
                    more functional.
                  </p>
                </div>
              </div>
              <div className="moment reveal-up">
                <div className="date">Next</div>
                <div>
                  <h3>More chapters, please.</h3>
                  <p>
                    More books, more laughs, more adventures, and hopefully more Minecraft sessions
                    that actually happen.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="hopes">
          <div className="wrap">
            <div className="section-head">
              <div>
                <div className="eyebrow">05 / The year ahead</div>
                <h2>Tell me your hopes.</h2>
              </div>
              <p>
                Write down what you're hoping seventeen brings, and the Department of Vibes will
                issue a forecast made just for you.
              </p>
            </div>
            <HopesForecast />
          </div>
        </section>

        <section id="final" className="letter-section">
          <div className="wrap">
            <div className="eyebrow">06 / The part without the statistics</div>
            <h2 className="letter-title">A note for you.</h2>
            <p className="letter-sub">Sealed, stamped, and hand-delivered by the internet.</p>
            <Letter />
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          Made with <strong>care</strong>, a little humour, and an unreasonable amount of Batman
          discourse.
          <br />
          <span>FOR ELENA · 2026</span>
        </div>
      </footer>
    </div>
  );
}
