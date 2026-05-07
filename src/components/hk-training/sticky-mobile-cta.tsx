"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

export function StickyMobileCta({
  href = "/training#iclosed-form",
  label = "Candidater",
}: {
  href?: string;
  label?: string;
}) {
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [footerInView, setFooterInView] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolledPastHero(window.scrollY > 600);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const observer = new IntersectionObserver(
      ([entry]) => setFooterInView(entry.isIntersecting),
      { rootMargin: "0px 0px -10% 0px" }
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const visible = scrolledPastHero && !footerInView;

  return (
    <div
      className={cn(
        "md:hidden fixed bottom-4 left-4 right-4 z-40 transition-all duration-280",
        visible
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 translate-y-4 scale-[0.98] pointer-events-none"
      )}
      style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
    >
      <Link
        href={href}
        className="group flex items-center justify-center h-13 rounded-full bg-brand-cta text-white text-sm font-semibold uppercase tracking-wide shadow-[var(--shadow-floating)] transition-all duration-240 hover:bg-brand-cta-hover hover:text-background active:scale-[0.98] gap-2"
      >
        {label}
        <ArrowRight size={16} />
      </Link>
    </div>
  );
}
