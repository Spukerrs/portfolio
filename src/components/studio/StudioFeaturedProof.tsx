"use client";

import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Activity, Code2 } from "lucide-react";
import { YoutubeIcon } from "@/components/ui/BrandIcons";
import { portfolioData, type Project } from "@/data/portfolio";
import { studioData, type StudioProofCase } from "@/data/studio";
import { studioTranslations, localizeProject } from "@/data/translations";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import { fetchLiveProjects } from "@/lib/supabase/portfolio-service";

interface ProofCardItem extends StudioProofCase {
  sourceProject?: Project;
}

const staticProjectMap = new Map(
  portfolioData.projects.map((p) => [p.id, p])
);

function buildInitialItems(): ProofCardItem[] {
  return studioData.featuredProof.map((item) => ({
    ...item,
    sourceProject: staticProjectMap.get(item.id),
  }));
}

export function StudioFeaturedProof() {
  const { locale } = useLocale();
  const t = studioTranslations[locale].proof;
  const shouldReduceMotion = useReducedMotion();
  const [proofItems, setProofItems] = useState<ProofCardItem[]>(buildInitialItems);

  useEffect(() => {
    if (!isSupabaseConfigured()) return;
    let active = true;

    fetchLiveProjects().then((liveProjects) => {
      if (!active) return;
      const liveMap = new Map(liveProjects.map((p) => [p.id, p]));

      const updatedExisting: ProofCardItem[] = studioData.featuredProof.map((item) => {
        const live = liveMap.get(item.id) ?? staticProjectMap.get(item.id);
        if (!live) return item;
        return {
          ...item,
          githubUrl: live.githubUrl ?? item.githubUrl,
          demoUrl: live.demoUrl ?? item.demoUrl,
          youtubeUrl: live.youtubeUrl ?? item.youtubeUrl,
          tags: live.tags.length > 0 ? live.tags : item.tags,
          sourceProject: live,
        };
      });

      const existingIds = new Set(studioData.featuredProof.map((i) => i.id));
      const newFeatured: ProofCardItem[] = liveProjects
        .filter((p) => p.featured && !existingIds.has(p.id))
        .map((p) => ({
          id: p.id,
          title: p.title,
          category: p.category,
          tagline: p.tagline,
          solution: p.solution,
          metrics: p.metrics || "Production-ready architecture",
          status:
            p.status === "En producción"
              ? "In Production"
              : p.status === "En desarrollo"
              ? "In Development"
              : "Prototype",
          tags: p.tags,
          githubUrl: p.githubUrl,
          demoUrl: p.demoUrl,
          youtubeUrl: p.youtubeUrl,
          accentColor: p.abstractVisual.accentColor,
          span: p.span,
          sourceProject: p,
        }));

      setProofItems([...updatedExisting, ...newFeatured]);
    });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="proof"
      aria-labelledby="proof-heading"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-border/50 scroll-mt-24"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
        <div>
          <p className="text-xs font-mono uppercase tracking-widest text-accent mb-2">
            {t.eyebrow}
          </p>
          <h2
            id="proof-heading"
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
        {proofItems.map((rawItem, index) => {
          const localizedSource = rawItem.sourceProject
            ? localizeProject(rawItem.sourceProject, locale)
            : null;

          const item = localizedSource
            ? {
                ...rawItem,
                title: localizedSource.title,
                tagline: localizedSource.tagline,
                solution: localizedSource.solution,
                metrics: localizedSource.metrics ?? rawItem.metrics,
              }
            : rawItem;

          return (
            <motion.article
              key={item.id}
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.07, ease: [0.23, 1, 0.32, 1] }}
              className={`${item.span} group p-6 sm:p-8 rounded-2xl bg-surface border border-border hover:border-border-hover transition-colors flex flex-col justify-between gap-6`}
            >
              <div>
                {/* Top metadata row */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-mono text-muted">
                    {item.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-background border border-border text-[11px] font-mono text-foreground/90">
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: item.accentColor }}
                      aria-hidden="true"
                    />
                    {t.statusMap[item.status]}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground mb-2">
                  {item.title}
                </h3>

                <p className="text-sm font-medium text-foreground/90 mb-3">
                  {item.tagline}
                </p>

                <p className="text-sm text-muted leading-relaxed mb-5">
                  {item.solution}
                </p>

                {/* Visible Metrics Box */}
                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-background border border-border text-xs font-mono text-accent">
                  <Activity className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{item.metrics}</span>
                </div>
              </div>

              {/* Footer: Tags & Links (including optional youtubeUrl) */}
              <div className="pt-4 border-t border-border/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-md bg-background border border-border text-[11px] font-mono text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {item.youtubeUrl && (
                    <a
                      href={item.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Watch YouTube breakdown for ${item.title}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent-muted border border-accent/25 text-xs font-mono text-accent hover:bg-accent/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <YoutubeIcon className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.videoBtn}</span>
                    </a>
                  )}

                  {item.demoUrl && (
                    <a
                      href={item.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open live demo for ${item.title}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-background border border-border hover:border-border-hover text-xs font-mono text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <span>{t.liveBtn}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}

                  {item.githubUrl && (
                    <a
                      href={item.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View source repository for ${item.title}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-background border border-border hover:border-border-hover text-xs font-mono text-muted hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.repoBtn}</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
