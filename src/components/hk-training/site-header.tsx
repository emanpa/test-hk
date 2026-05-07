"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { BrandLogo } from "./brand-logo";

const navLinks = [
  { label: "L'Académie", href: "/academie" },
  { label: "SERVICES", href: "/services" },
  { label: "Notre Staff", href: "/notre-staff" },
  { label: "Astuces", href: "/astuces" },
];

export function SiteHeader({ revealAfterHero = false }: { revealAfterHero?: boolean }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(!revealAfterHero);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      if (revealAfterHero) {
        setPastHero(window.scrollY > window.innerHeight * 0.85);
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [revealAfterHero]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 [body.nav-hidden_&]:-translate-y-full [body.nav-hidden_&]:opacity-0 [body.nav-hidden_&]:pointer-events-none",
        !pastHero && "-translate-y-full opacity-0 pointer-events-none",
        scrolled
          ? "bg-[rgba(24,23,23,0.92)] backdrop-blur-md border-b border-border-subtle shadow-[var(--shadow-floating)]"
          : "bg-[rgba(24,23,23,0.96)] border-b border-border-subtle"
      )}
    >
      <div className="section-container">
        <nav className="flex items-center justify-between h-[72px]">

          <Link
            href="/"
            className="group flex min-h-11 items-center"
            aria-label="HK Academy — Accueil"
          >
            <BrandLogo
              priority
              className="w-12 transition-transform duration-240 group-hover:scale-[1.03]"
            />
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8 lg:gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "group relative text-[13px] font-bold uppercase tracking-[0.22em] hover:text-brand-cta transition-colors duration-220 py-1",
                  "text-foreground/80"
                )}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className="absolute left-0 -bottom-0.5 h-px w-full origin-left scale-x-0 bg-brand-cta transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <Link
            href="/contact"
            className="hidden md:inline-flex items-center gap-2 h-11 px-6 rounded-full bg-brand-cta text-white text-sm font-semibold uppercase tracking-wide transition-all duration-240 hover:bg-brand-cta-hover hover:text-background hover:-translate-y-px group"
          >
            Parlons ensemble
            <ArrowRight size={14} className="transition-transform duration-220 group-hover:translate-x-0.5" />
          </Link>

          {/* Mobile trigger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-full border border-border-subtle text-foreground bg-[rgba(24,23,23,0.6)] backdrop-blur-sm"
            aria-expanded={isOpen}
            aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </div>

      {/* Mobile Panel */}
      <div
        className={cn(
          "md:hidden absolute left-4 right-4 top-[calc(100%+8px)] rounded-[24px] border border-border-subtle bg-[rgba(24,23,23,0.96)] backdrop-blur-lg p-5 shadow-[var(--shadow-floating)] transition-all duration-300",
          isOpen
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 -translate-y-2 scale-[0.98] pointer-events-none"
        )}
        style={{ transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }}
      >
        <div className="flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="flex items-center px-4 py-3 rounded-xl text-base font-semibold uppercase tracking-widest text-foreground/70 hover:text-foreground hover:bg-white/5 transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-3 pt-3 border-t border-border-subtle">
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 h-12 rounded-full bg-brand-cta text-white text-sm font-semibold uppercase tracking-wide transition-all duration-240 hover:bg-brand-cta-hover hover:text-background"
            >
              Parlons ensemble
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 -z-10"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}
    </header>
  );
}
