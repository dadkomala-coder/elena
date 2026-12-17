import { useEffect, useState, type KeyboardEvent } from "react";

import { burstConfetti, prefersReducedMotion } from "./confetti";

type Stat = {
  label: string;
  value: number;
  decimals: number;
  suffix: string;
  title: string;
  text: string;
  className: string;
};

const STATS: Stat[] = [
  {
    label: "The group-chat snapshot",
    value: 1880,
    decimals: 0,
    suffix: "",
    title: "Messages in the archive",
    text: "A whole lot of conversation, chaos, homework, and little moments.",
    className: "span4 tint-sage",
  },
  {
    label: "Elena's contribution",
    value: 213,
    decimals: 0,
    suffix: "",
    title: "Messages from you",
    text: "Quietly making your presence known, one useful reply or perfectly timed reaction at a time.",
    className: "span4 tint-lav",
  },
  {
    label: "A very important percentage",
    value: 11.3,
    decimals: 1,
    suffix: "%",
    title: "Of the group messages",
    text: "Small percentage. Noticeable impact. The maths checks out emotionally.",
    className: "span4 tint-pink",
  },
  {
    label: "The media department",
    value: 46,
    decimals: 0,
    suffix: "",
    title: "Photos, stickers & other contributions",
    text: "Because sometimes a picture, a sticker, or one well-timed reaction says everything.",
    className: "span6",
  },
  {
    label: "The text department",
    value: 167,
    decimals: 0,
    suffix: "",
    title: "Text messages",
    text: "Including helpful answers, dry one-liners, and the occasional perfectly timed “💀”.",
    className: "span6",
  },
];

function format(value: number, decimals: number): string {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function CountUp({ stat }: { stat: Stat }) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (prefersReducedMotion()) {
      setShown(stat.value);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / 1300);
      setShown(stat.value * (1 - Math.pow(1 - progress, 3)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [stat.value]);
  return (
    <div className="stat shown">
      ~{format(shown, stat.decimals)}
      {stat.suffix}
    </div>
  );
}

export function StatsReveal() {
  const [revealed, setRevealed] = useState<boolean[]>(() => STATS.map(() => false));
  const [barFilled, setBarFilled] = useState(false);
  const count = revealed.filter(Boolean).length;
  const allRevealed = count === STATS.length;

  useEffect(() => {
    if (!allRevealed) {
      setBarFilled(false);
      return;
    }
    const timer = window.setTimeout(() => setBarFilled(true), 150);
    return () => window.clearTimeout(timer);
  }, [allRevealed]);

  const reveal = (index: number, target: Element) => {
    if (revealed[index]) return;
    const next = revealed.map((r, i) => (i === index ? true : r));
    setRevealed(next);
    if (next.every(Boolean)) burstConfetti(target);
  };

  const onKey = (e: KeyboardEvent<HTMLElement>, index: number) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      reveal(index, e.currentTarget);
    }
  };

  return (
    <>
      <div className="stats-bar">
        <span aria-live="polite">
          {allRevealed
            ? "All five numbers revealed. The Department of Vibes thanks you."
            : `${count} of ${STATS.length} numbers revealed. Tap a card to uncover it.`}
        </span>
        {allRevealed ? (
          <button
            type="button"
            className="btn secondary"
            onClick={() => setRevealed(STATS.map(() => false))}
          >
            Hide them again
          </button>
        ) : (
          <button
            type="button"
            className="btn secondary"
            onClick={() => setRevealed(STATS.map(() => true))}
          >
            Reveal everything
          </button>
        )}
      </div>
      <div className="grid">
        {STATS.map((stat, i) => {
          const open = revealed[i] === true;
          return (
            <article
              key={stat.label}
              className={`card reveal-up ${stat.className}${open ? "" : " tappable"}`}
              {...(open
                ? {}
                : {
                    role: "button",
                    tabIndex: 0,
                    "aria-label": `Reveal: ${stat.label}`,
                    onClick: (e) => reveal(i, e.currentTarget),
                    onKeyDown: (e) => onKey(e, i),
                  })}
            >
              <div className="number">{stat.label}</div>
              {open ? <CountUp stat={stat} /> : <div className="stat hidden-stat">???</div>}
              <h3 className={open ? "" : "locked"}>{stat.title}</h3>
              {open ? <p>{stat.text}</p> : <span className="hint">✿ Tap to reveal</span>}
            </article>
          );
        })}
      </div>
      {allRevealed && (
        <div className="card share">
          <div className="number">Bonus chart · your slice of the chat</div>
          <div
            className="share-track"
            role="img"
            aria-label="Elena wrote about 11.3% of the group messages"
          >
            <div className="share-fill" style={{ width: barFilled ? "11.3%" : "0%" }} />
          </div>
          <div className="share-legend">
            <span>Elena · ~213 messages</span>
            <span>Everyone else · ~1,667</span>
          </div>
        </div>
      )}
      <p className="stat-foot">
        * Approximate counts from the analysed group-chat export. The archive is not a complete
        measure of anyone's impact — thankfully.
      </p>
    </>
  );
}
