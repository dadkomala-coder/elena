import { useState, type KeyboardEvent } from "react";

import { burstConfetti } from "./confetti";

const AWARDS = [
  {
    medal: "🌿",
    title: "The Academic Lifeline",
    text: "For sharing notes, answering school questions, and helping everyone find the right page, room, or deadline.",
  },
  {
    medal: "🧭",
    title: "The Human OneNote",
    text: "For somehow knowing where the information is, even when the rest of the group has collectively forgotten how school works.",
  },
  {
    medal: "💬",
    title: "Timing Is Everything",
    text: "For dry humour, short reactions, and the ability to say a lot with approximately three words.",
  },
  {
    medal: "📚",
    title: "The Plot-Twist Provider",
    text: "For the classic “I don't have the notes” followed by a generous delivery of photos the next day. A beautiful character arc.",
  },
  {
    medal: "🛡️",
    title: "Quietly on Team Peace",
    text: "For preferring things to stay kind, sensible, and drama-free. An underrated superpower, honestly.",
  },
  {
    medal: "🦇",
    title: "Gotham's Chief Counsel",
    text: "For defending Batman with the kind of dedication usually reserved for actual court proceedings.",
  },
];

export function Awards() {
  const [collected, setCollected] = useState<boolean[]>(() => AWARDS.map(() => false));
  const count = collected.filter(Boolean).length;

  const collect = (index: number, target: Element) => {
    if (collected[index]) return;
    const next = collected.map((c, i) => (i === index ? true : c));
    setCollected(next);
    if (next.every(Boolean)) burstConfetti(target, 70);
  };

  const onKey = (e: KeyboardEvent<HTMLElement>, index: number) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      collect(index, e.currentTarget);
    }
  };

  return (
    <>
      <div className="stats-bar">
        <span aria-live="polite">
          {count === AWARDS.length
            ? "All six awards accepted. Speech optional, trophy cabinet full."
            : `${count} of ${AWARDS.length} awards accepted. Tap one to accept it.`}
        </span>
      </div>
      <div className="grid">
        {AWARDS.map((award, i) => {
          const done = collected[i] === true;
          return (
            <article
              key={award.title}
              className={`card span6 award reveal-up ${done ? "collected" : "tappable"}`}
              {...(done
                ? {}
                : {
                    role: "button",
                    tabIndex: 0,
                    "aria-label": `Accept award: ${award.title}`,
                    onClick: (e) => collect(i, e.currentTarget),
                    onKeyDown: (e) => onKey(e, i),
                  })}
            >
              {done && <span className="stamp">ACCEPTED</span>}
              <div className="medal">{award.medal}</div>
              <div className="number">Award 00{i + 1}</div>
              <h3>{award.title}</h3>
              <p>{award.text}</p>
            </article>
          );
        })}
      </div>
    </>
  );
}
