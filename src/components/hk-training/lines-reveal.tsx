"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

interface LinesRevealProps {
  /** Each entry becomes one masked line (string or ReactNode for inline styling) */
  lines: React.ReactNode[];
  /** HTML element to render as (e.g. "h1", "h2") */
  as?: "h1" | "h2" | "h3" | "p";
  /** Delay between each line in ms */
  stagger?: number;
  /** Initial delay before first line in ms */
  startDelay?: number;
  /** Fire immediately instead of on scroll-in */
  immediate?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Editorial "masked lines" headline reveal.
 * Each line sits inside an overflow-hidden box and translates up from below,
 * staggered by a configurable delay. Respects prefers-reduced-motion.
 */
export function LinesReveal({
  lines,
  as: Tag = "h1",
  stagger = 120,
  startDelay = 0,
  immediate = false,
  className,
  style,
}: LinesRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    if (immediate) return;
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [immediate]);

  return (
    <Tag
      ref={ref as React.RefObject<HTMLHeadingElement>}
      className={className}
      style={style}
    >
      {lines.map((line, i) => (
        <span
          key={i}
          className="block overflow-hidden"
          style={{ lineHeight: "inherit" }}
        >
          <span
            className={cn(
              "inline-block will-change-transform transition-[transform,filter,opacity] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
              visible
                ? "translate-y-0 opacity-100 blur-0"
                : "translate-y-full opacity-0 blur-md"
            )}
            style={{
              transitionDelay: visible ? `${startDelay + i * stagger}ms` : "0ms",
            }}
          >
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}
