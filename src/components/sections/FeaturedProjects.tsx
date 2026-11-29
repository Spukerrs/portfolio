"use client";

import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Star, Activity } from "lucide-react";
import { GithubIcon, LinkedinIcon, YoutubeIcon } from "@/components/ui/BrandIcons";
import { portfolioData, type Project } from "@/data/portfolio";
import { portfolioTranslations, localizeProject } from "@/data/translations";
import { useLocale } from "@/lib/i18n/LocaleContext";
import {
  fetchLiveProjects,
  MAX_FEATURED_PROJECTS,
} from "@/lib/supabase/portfolio-service";

export function FeaturedProjects() {
  const { locale } = useLocale();
  const t = portfolioTranslations[locale].featured;
  const tProj = portfolioTranslations[locale].projects;
  const shouldReduceMotion = useReducedMotion();

  const [projects, setProjects] = useState<Project[]>(() =>
    portfolioData.projects.filter((p) => p.featured).slice(0, MAX_FEATURED_PROJECTS)
  );

  useEffect(() => {
    let active = true;
    fetchLiveProjects().then((live) => {
      if (!active) return;
      setProjects(live.filter((p) => p.featured).slice(0, MAX_FEATURED_PROJECTS));
    });
    return () => {
      active = false;
    };
  }, []);

  if (projects.length === 0) return null;

  return (
    <section
      id="destacados"
      aria-labelledby="featured-projects-heading"
      className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-border/40 scroll-mt-24"
    >
      <div className="flex flex-col items-center text-center mb-12">
        <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-accent mb-2">
          <Star className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t.eyebrow}</span>
        </span>
        <h2
          id="featured-projects-heading"
          className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4"
        >
          {t.heading}
        </h2>
        <p className="text-muted max-w-xl text-sm sm:text-base">{t.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((rawProject, idx) => {
          const project = localizeProject(rawProject, locale);
          const spanClass =
            projects.length === 4 && idx === 0
              ? "lg:col-span-2"
              : projects.length === 5 && idx < 2
              ? "md:col-span-1 lg:col-span-1"
              : "";

          return (
            <motion.article
              key={project.id}
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.23, 1, 0.32, 1] }}
              className={`${spanClass} group p-6 rounded-3xl bg-surface border border-border hover:border-accent/50 transition-all flex flex-col justify-between gap-5`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-accent-muted border border-accent/25 text-[11px] font-mono text-accent">
                    <Star className="w-3 h-3 fill-current" aria-hidden="true" />
                    <span>{t.badge}</span>
                  </span>
                  <span className="text-[11px] font-mono text-muted">
                    {tProj.statusLabels[project.status]}
                  </span>
                </div>

                {project.media?.src && (
                  <div className="relative w-full h-40 rounded-2xl overflow-hidden border border-border/80 bg-background mb-5">
                    {project.media.type === "video" ? (
                      <video
                        src={project.media.src}
                        poster={project.media.poster}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={project.media.src}
                        alt={project.media.alt || project.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    )}
                  </div>
                )}

                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground group-hover:text-accent transition-colors mb-2">
                  {project.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted leading-relaxed mb-4">
                  {project.tagline}
                </p>

                {project.coAuthor && (
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-background border border-border text-[11px] font-mono text-muted mb-3">
                    <span>{tProj.coDevelopedWith}</span>
                    {project.coAuthor.linkedinUrl ? (
                      <a
                        href={project.coAuthor.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-accent-sky hover:underline"
                      >
                        <LinkedinIcon className="w-3 h-3" aria-hidden="true" />
                        <span className="font-semibold text-foreground">
                          {project.coAuthor.name}
                        </span>
                      </a>
                    ) : (
                      <span className="font-semibold text-foreground">
                        {project.coAuthor.name}
                      </span>
                    )}
                  </div>
                )}

                {project.metrics && (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-background border border-border text-[11px] font-mono text-accent">
                    <Activity className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{project.metrics}</span>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-border/60 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md bg-background border border-border/60 text-[10px] font-mono text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  {project.youtubeUrl && (
                    <a
                      href={project.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t.viewVideo} — ${project.title}`}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-accent-muted border border-accent/25 text-[11px] font-mono text-accent hover:bg-accent/20 transition-colors"
                    >
                      <YoutubeIcon className="w-3 h-3" aria-hidden="true" />
                      <span>{t.viewVideo}</span>
                    </a>
                  )}
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t.viewDemo} — ${project.title}`}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-background border border-border hover:border-border-hover text-[11px] font-mono text-foreground transition-colors"
                    >
                      <span>{t.viewDemo}</span>
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t.viewRepo} — ${project.title}`}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-background border border-border hover:border-border-hover text-[11px] font-mono text-muted hover:text-foreground transition-colors"
                    >
                      <GithubIcon className="w-3 h-3" aria-hidden="true" />
                      <span>{t.viewRepo}</span>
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
