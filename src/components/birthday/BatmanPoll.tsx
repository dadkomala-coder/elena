import { useState } from "react";

import { burstConfetti } from "./confetti";

const DODGES = [
  { label: "No, objection", x: 0, y: 0 },
  { label: "Objection overruled", x: 34, y: -10 },
  { label: "Nice try", x: -18, y: 8 },
  { label: "The court disagrees", x: 22, y: 4 },
  { label: "Fine. Yes.", x: 0, y: 0 },
];

export function BatmanPoll() {
  const [tries, setTries] = useState(0);
  const [voted, setVoted] = useState(false);
  const dodge = DODGES[Math.min(tries, DODGES.length - 1)] ?? DODGES[0];
  const givenUp = tries >= DODGES.length - 1;

  const vote = (target: Element) => {
    setVoted(true);
    burstConfetti(target, 36);
  };

  return (
    <div className="card poll reveal-up">
      <div className="number">The jury will now vote</div>
      <h3>Is being rich a superpower?</h3>
      {voted ? (
        <>
          <p className="verdict">
            Verdict: 100% of the jury sides with Elena. It is his superpower. Court adjourned. 🦇
          </p>
          <div className="poll-buttons">
            <button
              type="button"
              className="btn secondary"
              onClick={() => {
                setVoted(false);
                setTries(0);
              }}
            >
              Demand a retrial
            </button>
          </div>
        </>
      ) : (
        <>
          <p>Choose carefully. The defence is watching.</p>
          <div className="poll-buttons">
            <button type="button" className="btn" onClick={(e) => vote(e.currentTarget)}>
              Yes, obviously
            </button>
            <button
              type="button"
              className="btn secondary dodge"
              style={{ transform: `translate(${dodge?.x ?? 0}px, ${dodge?.y ?? 0}px)` }}
              onClick={(e) => (givenUp ? vote(e.currentTarget) : setTries((t) => t + 1))}
            >
              {dodge?.label}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
