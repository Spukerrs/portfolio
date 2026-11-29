"use client";

import { motion, useReducedMotion } from "motion/react";
import { CheckCircle2 } from "lucide-react";
import { studioTranslations } from "@/data/translations";
import { useLocale } from "@/lib/i18n/LocaleContext";

export function StudioProcess() {
  const { locale } = useLocale();
  const t = studioTranslations[locale].process;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-border/50 scroll-mt-24"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
        <div>
          <p className="text-xs font-mono uppercase tracking-widest text-accent mb-2">
            {t.eyebrow}
          </p>
          <h2
            id="process-heading"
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
        {t.steps.map((item, index) => (
          <motion.div
            key={item.step}
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: index * 0.08, ease: [0.23, 1, 0.32, 1] }}
            className="p-6 sm:p-8 rounded-2xl bg-surface border border-border flex flex-col justify-between gap-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-6">
                <span className="text-3xl font-mono font-bold text-accent">
                  {item.step}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-background border border-border text-xs font-mono text-muted">
                  {item.duration}
                </span>
              </div>

              <h3 className="text-xl font-bold tracking-tight text-foreground mb-3">
                {item.title}
              </h3>

              <p className="text-sm text-muted leading-relaxed">
                {item.description}
              </p>
            </div>

            <ul className="pt-4 border-t border-border/70 space-y-2 text-xs font-mono text-foreground/90">
              {item.deliverables.map((deliverable) => (
                <li key={deliverable} className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
                  <span>{deliverable}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
