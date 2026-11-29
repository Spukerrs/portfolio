"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { Menu, X, ArrowUpRight, ArrowLeft } from "lucide-react";
import { YoutubeIcon } from "@/components/ui/BrandIcons";
import { studioData } from "@/data/studio";
import { studioTranslations } from "@/data/translations";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";

export function StudioNavbar() {
  const { locale } = useLocale();
  const t = studioTranslations[locale].nav;
  const shouldReduceMotion = useReducedMotion();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: t.services, href: "#services" },
    { name: t.proof, href: "#proof" },
    { name: t.process, href: "#process" },
    { name: t.contact, href: "#contact" },
  ];

  return (
    <motion.header
      initial={shouldReduceMotion ? { y: 0, opacity: 1 } : { y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4 sm:pt-6"
    >
      <div className="w-full max-w-5xl">
        <nav
          aria-label="PromptToProd Studio Navigation"
          className="flex items-center justify-between w-full px-4 py-2.5 rounded-full bg-background/85 backdrop-blur-md border border-border shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
        >
          {/* Brand identity */}
          <Link
            href="/studio"
            className="flex items-center gap-2.5 px-2 py-1 rounded-md text-sm font-mono font-semibold tracking-tight text-foreground hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span className="inline-block w-2 h-2 rounded-full bg-accent animate-pulse" aria-hidden="true" />
            <span>{studioData.brand.name}</span>
            <span className="hidden sm:inline-block text-[11px] font-mono px-1.5 py-0.5 rounded bg-surface border border-border text-muted">
              {studioData.brand.shortName}
            </span>
          </Link>

          {/* Desktop navigation links */}
          <div className="hidden md:flex items-center gap-1 text-sm font-medium text-muted">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3.5 py-1.5 rounded-full hover:text-foreground hover:bg-white/[0.04] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right actions */}
          <div className="hidden md:flex items-center gap-2">
            <LanguageSwitcher />
            <Link
              href="/"
              aria-label="Back to shair.dev home"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border bg-surface/60 hover:bg-surface-hover hover:border-border-hover text-xs font-mono text-muted hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.home}</span>
            </Link>
            <a
              href={studioData.brand.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="PromptToProd YouTube channel"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border bg-surface/60 hover:bg-surface-hover hover:border-border-hover text-xs font-mono text-muted hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <YoutubeIcon className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
              <span>{studioData.brand.youtubeHandle}</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-accent text-background text-xs font-semibold hover:bg-accent/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <span>{t.cta}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="md:hidden p-2 rounded-full text-muted hover:text-foreground hover:bg-white/[0.05] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </nav>

        {/* Mobile dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-2 p-4 rounded-2xl bg-surface/95 backdrop-blur-md border border-border shadow-2xl flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-xl text-sm font-medium text-muted hover:text-foreground hover:bg-white/[0.04] transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="h-px bg-border my-1" />
            <div className="flex justify-center py-1">
              <LanguageSwitcher />
            </div>
            <div className="flex items-center justify-between gap-2 pt-1">
              <a
                href={studioData.brand.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-border bg-background text-xs font-mono text-muted hover:text-foreground"
              >
                <YoutubeIcon className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                <span>{studioData.brand.youtubeHandle}</span>
              </a>
              <Link
                href="/"
                className="text-xs font-mono text-muted hover:text-foreground px-3 py-2"
              >
                shair.dev →
              </Link>
            </div>
          </div>
        )}
      </div>
    </motion.header>
  );
}
