"use client";

import { motion, useReducedMotion } from "motion/react";
import { Gauge, Workflow, Layers, Check } from "lucide-react";
import { studioData, type StudioService } from "@/data/studio";
import { studioTranslations } from "@/data/translations";
import { useLocale } from "@/lib/i18n/LocaleContext";

const ICON_MAP: Record<string, typeof Gauge> = {
  "websites-redesigns": Gauge,
  "ai-automations": Workflow,
  "custom-mvps": Layers,
};

const ACCENT_STYLES: Record<StudioService["accent"], string> = {
  emerald: "text-accent bg-accent-muted border-accent/25",
  sky: "text-accent-sky bg-accent-sky/10 border-accent-sky/25",
  amber: "text-amber-400 bg-amber-400/10 border-amber-400/25",
};

export function StudioServicesBento() {
  const { locale } = useLocale();
  const t = studioTranslations[locale].services;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto scroll-mt-24"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
        <div>
          <p className="text-xs font-mono uppercase tracking-widest text-accent mb-2">
            {t.eyebrow}
          </p>
          <h2
            id="services-heading"
            className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground"
          >
            {t.heading}
          </h2>
        </div>
        <p className="text-sm sm:text-base text-muted max-w-md">
          {t.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {studioData.services.map((service, index) => {
          const Icon = ICON_MAP[service.id] ?? Layers;
          const isWide = service.span === "md:col-span-3";
          const localized = t.items.find((i) => i.id === service.id) ?? service;

          return (
            <motion.article
              key={service.id}
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.08, ease: [0.23, 1, 0.32, 1] }}
              className={`${service.span} group relative p-6 sm:p-8 rounded-2xl bg-surface border border-border hover:border-border-hover transition-colors flex flex-col justify-between gap-6`}
            >
              <div className={isWide ? "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start" : "flex flex-col gap-5"}>
                <div className={isWide ? "lg:col-span-7 flex flex-col gap-4" : "flex flex-col gap-4"}>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-mono ${ACCENT_STYLES[service.accent]}`}
                    >
                      <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{localized.badge}</span>
                    </span>
                    <span className="text-xs font-mono text-muted-dark">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                    {localized.title}
                  </h3>

                  <p className="text-sm sm:text-base text-muted leading-relaxed">
                    {localized.description}
                  </p>
                </div>

                <ul
                  className={`${
                    isWide
                      ? "lg:col-span-5 lg:border-l lg:border-border lg:pl-6 pt-2 lg:pt-0"
                      : "pt-4 border-t border-border/70"
                  } space-y-2.5 text-sm text-foreground/90`}
                >
                  {localized.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 text-accent shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
