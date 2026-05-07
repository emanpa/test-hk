"use client";

import { useEffect, useRef, useState } from "react";

interface CountUpProps {
  /** The final number to count to (e.g. 200, 10, 5) */
  end: number;
  /** Suffix to append after the number (e.g. "+", "★") */
  suffix?: string;
  /** Animation duration in ms */
  duration?: number;
  className?: string;
  /** Optional className applied only to the suffix span (e.g. to color it) */
  suffixClassName?: string;
}

/**
 * Counts from 0 to `end` once when the element scrolls into view.
 * Uses requestAnimationFrame with an ease-out curve for a natural deceleration.
 * Respects `prefers-reduced-motion` (shows final value immediately).
 */
export function CountUp({ end, suffix = "", duration = 1600, className, suffixClassName }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);
  const firedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Reduced motion: snap to final value
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      setValue(end);
      return;
    }

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !firedRef.current) {
          firedRef.current = true;
          obs.disconnect();

          const start = performance.now();
          const tick = (now: number) => {
            const elapsed = now - start;
            const t = Math.min(elapsed / duration, 1);
            // ease-out cubic
            const eased = 1 - Math.pow(1 - t, 3);
            setValue(Math.round(eased * end));
            if (t < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [end, duration]);

  return (
    <span ref={ref} className={className}>
      {value.toLocaleString("fr-FR")}
      {suffix && <span className={suffixClassName}>{suffix}</span>}
    </span>
  );
}
