import { useRef, useState, type PointerEvent } from "react";

import { burstConfetti } from "./confetti";

const TOTAL = 17;

export function Candles() {
  const [out, setOut] = useState<boolean[]>(() => Array.from({ length: TOTAL }, () => false));
  const boxRef = useRef<HTMLDivElement>(null);
  const left = out.filter((o) => !o).length;

  const blow = (index: number) => {
    setOut((prev) => {
      if (prev[index]) return prev;
      const next = prev.map((o, i) => (i === index ? true : o));
      if (next.every(Boolean)) burstConfetti(boxRef.current, 70);
      return next;
    });
  };

  // Lets a finger or pressed mouse sweep across the row to blow out several at once.
  const onSweep = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.buttons === 0) return;
    const hit = document.elementFromPoint(e.clientX, e.clientY)?.closest("[data-candle]");
    const index = Number(hit?.getAttribute("data-candle"));
    if (hit && Number.isInteger(index)) blow(index);
  };

  return (
    <div className="wish">
      <div className="number">First things first · make a wish</div>
      <div className="candles" ref={boxRef} onPointerMove={onSweep}>
        {out.map((isOut, i) => (
          <button
            key={i}
            type="button"
            data-candle={i}
            className={`candle${isOut ? " out" : ""}`}
            aria-label={`Candle ${i + 1}${isOut ? ", blown out" : ""}`}
            onClick={() => blow(i)}
          >
            <span className="flame" />
          </button>
        ))}
      </div>
      {left > 0 ? (
        <p aria-live="polite">
          {left === TOTAL
            ? "Seventeen candles. Tap or swipe across them to blow them out."
            : `${left} ${left === 1 ? "candle" : "candles"} to go. Keep blowing.`}
        </p>
      ) : (
        <p aria-live="polite">
          Wish officially registered. No refunds, no telling anyone.{" "}
          <button
            type="button"
            className="underline"
            onClick={() => setOut(Array.from({ length: TOTAL }, () => false))}
          >
            Light them again
          </button>
        </p>
      )}
    </div>
  );
}
