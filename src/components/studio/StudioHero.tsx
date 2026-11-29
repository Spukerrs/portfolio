"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Terminal, CheckCircle2 } from "lucide-react";
import { YoutubeIcon } from "@/components/ui/BrandIcons";
import { studioData } from "@/data/studio";
import { studioTranslations } from "@/data/translations";
import { useLocale } from "@/lib/i18n/LocaleContext";

export function StudioHero() {
  const { locale } = useLocale();
  const t = studioTranslations[locale].hero;
  const shouldReduceMotion = useReducedMotion();
  const { hero } = studioData;

  return (
    <section
      aria-labelledby="studio-hero-heading"
      className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 px-4 sm:px-6 lg:px-8 overflow-hidden border-b border-border/60"
    >
      {/* Subtle architectural hairline grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #f3f4f6 1px, transparent 1px), linear-gradient(to bottom, #f3f4f6 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Restrained emerald ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[540px] h-[320px] rounded-full bg-accent/10 blur-[120px]"
      />

      <div className="relative max-w-5xl mx-auto">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-border text-xs font-mono text-muted mb-8"
        >
          <Terminal className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
          <span>{t.pill}</span>
        </motion.div>

        <motion.h1
          id="studio-hero-heading"
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.06, ease: [0.23, 1, 0.32, 1] }}
          className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.06] max-w-4xl mb-6"
        >
          {t.headlineStart}
          <span className="text-accent">{t.headlineAccent}</span>
        </motion.h1>

        <motion.p
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12, ease: [0.23, 1, 0.32, 1] }}
          className="text-base sm:text-lg lg:text-xl text-muted max-w-2xl leading-relaxed mb-10"
        >
          {t.subtitle}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18, ease: [0.23, 1, 0.32, 1] }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-12"
        >
          <a
            href={hero.primaryCta.href}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-accent text-background text-sm font-semibold hover:bg-accent/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <span>{t.primaryCta}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href={hero.secondaryCta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-surface hover:bg-surface-hover border border-border hover:border-border-hover text-foreground text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <YoutubeIcon className="w-4 h-4 text-accent" aria-hidden="true" />
            <span>{t.secondaryCta}</span>
          </a>
        </motion.div>

        {/* Proof highlights */}
        <motion.ul
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.24 }}
          className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs sm:text-sm font-mono text-muted"
        >
          {t.highlights.map((item) => (
            <li key={item} className="inline-flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
