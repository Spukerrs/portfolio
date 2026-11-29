"use client";

import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function Footer() {
  const { profile } = portfolioData;

  const handleScrollToTop = () => {
    if (typeof window !== "undefined") {
      try {
        window.scrollTo({ top: 0, behavior: "smooth" });
        document.documentElement.scrollTo({ top: 0, behavior: "smooth" });
        document.body.scrollTo({ top: 0, behavior: "smooth" });
      } catch {
        window.scrollTo(0, 0);
      }
    }
  };

  return (
    <footer className="w-full border-t border-border/40 py-12 px-4 sm:px-6 lg:px-8 mt-12 bg-background">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-xs font-mono text-muted">
        {/* Left branding and disclaimer */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-2 text-center sm:text-left">
          <span className="text-foreground font-semibold">shair.dev</span>
          <span className="hidden sm:inline text-muted-dark">·</span>
          <span>© 2026 {profile.name}</span>
          <span className="hidden sm:inline text-muted-dark">·</span>
          <span className="text-muted-dark">Diseñado con precisión técnica</span>
        </div>

        {/* Right studio shortcut & back to top button */}
        <div className="flex items-center gap-3">
          <Link
            href="/studio"
            aria-label="Ir a PromptToProd Studio"
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-accent-muted border border-accent/25 text-accent hover:bg-accent/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span>PromptToProd Studio</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={handleScrollToTop}
            aria-label="Volver arriba al inicio de la página"
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface border border-border hover:border-border-hover text-muted hover:text-foreground transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span>Volver arriba</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
