"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  /** Stagger delay in ms — use in a map: `delay={i * 80}` */
  delay?: number;
  /** Root margin passed to IntersectionObserver — shifts trigger point */
  rootMargin?: string;
  /** Animation variant: 'blur-up' (default) or 'zoom' for images */
  effect?: "blur-up" | "zoom";
}

/**
 * Scroll-triggered entrance wrapper.
 * - `blur-up`: rises + unblurs (default, good for text/cards)
 * - `zoom`: scales down from 1.08 → 1 with blur (good for images / founder portrait)
 * - Respects `prefers-reduced-motion` via CSS keyframe downgrade to fade-in
 * - Disconnects observer after first trigger (no re-animation on scroll back)
 */
export function Reveal({
  children,
  className,
  style,
  delay = 0,
  rootMargin = "0px 0px -10% 0px",
  effect = "blur-up",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { rootMargin, threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [rootMargin]);

  const activeClass =
    effect === "zoom" ? "animate-reveal-zoom" : "animate-blur-in-up";

  return (
    <div
      ref={ref}
      className={cn(visible ? activeClass : "opacity-0", className)}
      style={{ ...style, animationDelay: visible ? `${delay}ms` : undefined }}
    >
      {children}
    </div>
  );
}
