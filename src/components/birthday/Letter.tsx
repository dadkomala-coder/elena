import { useEffect, useRef, useState, type CSSProperties } from "react";

import mascot from "@/assets/tiny-blue-mascot.webp.asset.json";

import { burstConfetti, prefersReducedMotion } from "./confetti";

type Stage = "sealed" | "opening" | "open";

const PARAGRAPHS = [
  "I wish you the happiest 17th birthday one could possibly wish for! I hope you have an amazing day and a great time, despite the little inconvenience of having a maths exam on your birthday.",
  "I'd like to use this occasion to celebrate you as a person, and not just the fact that you're one year closer to your inevitable demise.",
  "When I first met you, back in 10th grade, I honestly had no clue who you were. And if it weren't for Tim, I probably would've never even noticed you. But that's not really the point.",
  "The point is that I'm genuinely happy and appreciative that I got the chance to get to know you. I'm grateful to have the privilege of calling you a friend, because you're one of the very few people around whom I feel safe enough to open up and be myself.",
  "I'm really glad to have someone as kind, open-minded, and warm as you in my life. I appreciate you not only for the friend you are to me, but also for the person you are in general. I hope you never lose those qualities, because they're genuinely special.",
  "I hope all your dreams come true, that life takes you where you want to go, and that you get all the things you've been hoping for. And, most importantly, I hope your family eventually agrees to sponsor OUR startup ideas. We have a business empire to build, after all.",
  "Jokes aside, happy 17th birthday, Elena. I hope this next year brings you plenty of happiness, wonderful memories, and reasons to smile.",
  "Stay the way you are.",
];

const delay = (i: number) => ({ "--i": i }) as CSSProperties;

export function Letter() {
  const [stage, setStage] = useState<Stage>("sealed");
  const [forecast, setForecast] = useState(false);
  const paperRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    if (stage !== "open") return;
    paperRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    burstConfetti(paperRef.current, 30);
  }, [stage]);

  const open = () => {
    if (stage !== "sealed") return;
    if (prefersReducedMotion()) {
      setStage("open");
      return;
    }
    setStage("opening");
    timer.current = window.setTimeout(() => setStage("open"), 1900);
  };

  const close = () => {
    setForecast(false);
    setStage("sealed");
  };

  if (stage === "open") {
    return (
      <>
        <div className="paper" ref={paperRef} data-testid="letter">
          <img className="mascot" src={mascot.url} alt="A tiny blue mascot" loading="lazy" />
          <p className="greeting" style={delay(0)}>
            Hey Elena,
          </p>
          {PARAGRAPHS.map((text, i) => (
            <p key={i} style={delay(i + 1)}>
              {text}
            </p>
          ))}
          <p className="big" style={delay(PARAGRAPHS.length + 1)}>
            Happy birthday, you lesbian pijita <span className="heart">❤️</span>
          </p>
          <p className="signoff" style={delay(PARAGRAPHS.length + 2)}>
            — Your business partner
          </p>
        </div>
        <div className="letter-actions">
          <button type="button" className="btn" onClick={() => setForecast((f) => !f)}>
            {forecast ? "Keep the forecast hidden ↑" : "P.S. A tiny birthday forecast ✿"}
          </button>
          <button type="button" className="btn secondary" onClick={close}>
            Fold the letter back up
          </button>
        </div>
        {forecast && (
          <div className="note" style={{ maxWidth: 720, marginInline: "auto" }}>
            <strong>The official forecast:</strong>
            <br />
            Math exam, but after, sunny days ahead, excellent books on the horizon, unexpected little adventures, at
            least one more Batman debate, and a very high probability of people being glad they
            know you.
            <br />
            <br />
            May the year be gentle with you — and may the Minecraft server actually be online when
            everyone is free.
          </div>
        )}
      </>
    );
  }

  return (
    <div className="envelope-stage">
      <button
        type="button"
        className={`envelope${stage === "opening" ? " is-opening" : ""}`}
        onClick={open}
        aria-label="Open the letter for Elena"
      >
        <span className="env-back" />
        <span className="env-letter">
          Hey Elena,
          <i />
          <i />
          <i />
          <i />
        </span>
        <span className="env-front" />
        <span className="env-flap" />
        <span className="env-seal">♥</span>
      </button>
      <div className="envelope-hint" aria-live="polite">
        {stage === "opening" ? "Opening…" : "Tap the seal to open your letter"}
      </div>
    </div>
  );
}
