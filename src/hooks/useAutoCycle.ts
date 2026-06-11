import { useCallback, useEffect, useRef, useState } from "react";

interface AutoCycle {
  index: number;
  /** Jump to a specific index and restart the timer. */
  goTo: (next: number) => void;
  setPaused: (paused: boolean) => void;
}

/**
 * Cycles through `length` items every `intervalMs`, exposing the active index.
 * Auto-advance pauses when `paused` is true (e.g. while the user hovers).
 */
export function useAutoCycle(length: number, intervalMs = 4200): AutoCycle {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  // Bump this to restart the interval after a manual jump.
  const [tick, setTick] = useState(0);
  const lengthRef = useRef(length);
  lengthRef.current = length;

  useEffect(() => {
    if (paused || lengthRef.current <= 1) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % lengthRef.current);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs, paused, tick]);

  const goTo = useCallback((next: number) => {
    setIndex(((next % length) + length) % length);
    setTick((value) => value + 1);
  }, [length]);

  return { index, goTo, setPaused };
}
