"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { YoutubeIcon } from "@/components/ui/BrandIcons";
import { studioData } from "@/data/studio";
import { studioTranslations } from "@/data/translations";
import { useLocale } from "@/lib/i18n/LocaleContext";

export function StudioFooter() {
  const { locale } = useLocale();
  const t = studioTranslations[locale].footer;
  const handleScrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="w-full border-t border-border/50 py-12 px-4 sm:px-6 lg:px-8 mt-12 bg-background">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-xs font-mono text-muted">
        <div className="flex flex-col sm:flex-row items-center sm:items-center gap-2 sm:gap-3 text-center sm:text-left">
          <span className="text-foreground font-semibold">
            {studioData.brand.name} ({studioData.brand.shortName})
          </span>
          <span className="hidden sm:inline text-muted-dark">·</span>
          <span>© 2026 {studioData.brand.founderName}</span>
          <span className="hidden sm:inline text-muted-dark">·</span>
          <Link
            href="/"
            className="text-muted hover:text-foreground transition-colors underline underline-offset-4 decoration-border"
          >
            {t.personalPortfolio}
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={studioData.brand.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="PromptToProd YouTube channel"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface border border-border hover:border-border-hover text-muted hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <YoutubeIcon className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
            <span>{studioData.brand.youtubeHandle}</span>
          </a>

          <button
            type="button"
            onClick={handleScrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface border border-border hover:border-border-hover text-muted hover:text-foreground transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span>{t.backToTop}</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
