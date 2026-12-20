import { useEffect } from "react";
import { useReducedMotion } from "motion/react";

const MIN = 75;
const FAR = 94;
const REST = 104;
const MAX = 125;

/*
  Moves every copy of the name inside `stage` together. Letters open from their
  narrowest width on load, then widen near the mouse while the others give way.
*/
export function useElasticName(stage) {
  const still = useReducedMotion();

  useEffect(() => {
    const area = stage.current;
    const copies = [...area.querySelectorAll("[data-name]")].map((copy) => [
      ...copy.querySelectorAll("[data-letter]"),
    ]);
    const letters = copies[0];
    const paint = (i, value) => copies.forEach((copy) => (copy[i].style.fontStretch = `${value}%`));

    if (still) {
      letters.forEach((_, i) => paint(i, REST));
      return;
    }

    const state = letters.map(() => MIN);
    const started = performance.now();
    let pointer = null;
    let frame = 0;

    const tick = (now) => {
      // Read first, then write, so the browser lays out once per frame.
      const boxes = pointer && letters.map((el) => el.getBoundingClientRect());
      let moving = false;

      letters.forEach((_, i) => {
        let target = now - started > 300 + i * 55 ? REST : MIN;
        if (target === MIN) moving = true;

        if (boxes) {
          const b = boxes[i];
          const dx = pointer.x - (b.left + b.width / 2);
          const dy = pointer.y - (b.top + b.height / 2);
          const near = Math.exp(-(dx * dx + dy * dy * 1.6) / (2 * (b.height * 0.75) ** 2));
          target = FAR + (MAX - FAR) * near;
        }

        const delta = target - state[i];
        if (Math.abs(delta) > 0.05) {
          state[i] += delta * 0.09;
          paint(i, state[i].toFixed(2));
          moving = true;
        }
      });

      frame = moving ? requestAnimationFrame(tick) : 0;
    };

    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onMove = (e) => {
      if (e.pointerType !== "mouse") return;
      const b = letters[0].getBoundingClientRect();
      const close = e.clientY > b.top - b.height * 0.4 && e.clientY < b.bottom + b.height * 0.4;
      if (!close && !pointer) return;
      pointer = close ? { x: e.clientX, y: e.clientY } : null;
      wake();
    };
    const onLeave = () => {
      pointer = null;
      wake();
    };

    area.addEventListener("pointermove", onMove);
    area.addEventListener("pointerleave", onLeave);
    wake();

    return () => {
      cancelAnimationFrame(frame);
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", onLeave);
    };
  }, [stage, still]);
}
