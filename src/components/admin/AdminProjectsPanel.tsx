"use client";

import { useState, useEffect, useCallback, type FormEvent } from "react";
import { toast } from "sonner";
import {
  Plus,
  Pencil,
  Trash2,
  Upload,
  Loader2,
  X,
  Save,
  Star,
  Image as ImageIcon,
} from "lucide-react";
import type { Project, ProjectCategory } from "@/data/portfolio";
import { getSupabaseClient } from "@/lib/supabase/client";
import {
  mapProjectToRow,
  mapRowToProject,
  MAX_FEATURED_PROJECTS,
  uploadPortfolioMedia,
  type ProjectRow,
} from "@/lib/supabase/portfolio-service";

const CATEGORIES: ProjectCategory[] = [
  "Automatización & IA",
  "Video & Plugins",
  "Apps & Web",
];

const STATUSES: Project["status"][] = ["En producción", "En desarrollo", "Prototipo"];
const REPO_STATUSES: NonNullable<Project["repoStatus"]>[] = [
  "public",
  "private",
  "coming_soon",
];
const VISUAL_TYPES: Project["abstractVisual"]["type"][] = [
  "web-remaster",
  "waveform",
  "pipeline",
  "vision-guard",
  "sqlite-grid",
  "habit-breathe",
  "accessibility",
];

interface ProjectFormState {
  id: string;
  title: string;
  category: ProjectCategory;
  status: Project["status"];
  tagline: string;
  problem: string;
  solution: string;
  metrics: string;
  tagsText: string;
  featured: boolean;
  span: Project["span"];
  githubUrl: string;
  demoUrl: string;
  youtubeUrl: string;
  repoStatus: NonNullable<Project["repoStatus"]>;
  coAuthorName: string;
  coAuthorRole: string;
  coAuthorLinkedin: string;
  mediaUrl: string;
  mediaAlt: string;
  visualType: Project["abstractVisual"]["type"];
  accentColor: string;
  enTitle: string;
  enTagline: string;
  enProblem: string;
  enSolution: string;
  enMetrics: string;
  ptTitle: string;
  ptTagline: string;
  ptProblem: string;
  ptSolution: string;
  ptMetrics: string;
}

const EMPTY_FORM: ProjectFormState = {
  id: "",
  title: "",
  category: "Apps & Web",
  status: "En desarrollo",
  tagline: "",
  problem: "",
  solution: "",
  metrics: "",
  tagsText: "Next.js, TypeScript, Tailwind CSS",
  featured: false,
  span: "md:col-span-1",
  githubUrl: "",
  demoUrl: "",
  youtubeUrl: "",
  repoStatus: "public",
  coAuthorName: "",
  coAuthorRole: "",
  coAuthorLinkedin: "",
  mediaUrl: "",
  mediaAlt: "",
  visualType: "web-remaster",
  accentColor: "#10B981",
  enTitle: "",
  enTagline: "",
  enProblem: "",
  enSolution: "",
  enMetrics: "",
  ptTitle: "",
  ptTagline: "",
  ptProblem: "",
  ptSolution: "",
  ptMetrics: "",
};

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 60);
}

export function AdminProjectsPanel({ refreshKey }: { refreshKey: number }) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<ProjectFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [pendingFeaturedProject, setPendingFeaturedProject] = useState<{
    project: Project;
    isQuickToggle: boolean;
  } | null>(null);
  const [selectedReplaceId, setSelectedReplaceId] = useState<string>("");
  const [translationTab, setTranslationTab] = useState<"en" | "pt">("en");

  const featuredProjects = projects.filter((p) => p.featured);

  const loadProjects = useCallback(async () => {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error) {
      toast.error("Error cargando proyectos", { description: error.message });
    } else {
      setProjects(((data as ProjectRow[]) ?? []).map(mapRowToProject));
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    let active = true;
    const supabase = getSupabaseClient();
    if (!supabase) return;

    supabase
      .from("projects")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (!active) return;
        if (error) {
          toast.error("Error cargando proyectos", { description: error.message });
        } else {
          setProjects(((data as ProjectRow[]) ?? []).map(mapRowToProject));
        }
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [refreshKey]);

  const startNew = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setShowForm(true);
  };

  const startEdit = (project: Project) => {
    setEditingId(project.id);
    setForm({
      id: project.id,
      title: project.title,
      category: project.category,
      status: project.status,
      tagline: project.tagline,
      problem: project.problem,
      solution: project.solution,
      metrics: project.metrics ?? "",
      tagsText: project.tags.join(", "),
      featured: project.featured,
      span: project.span,
      githubUrl: project.githubUrl ?? "",
      demoUrl: project.demoUrl ?? "",
      youtubeUrl: project.youtubeUrl ?? "",
      repoStatus: project.repoStatus ?? "public",
      coAuthorName: project.coAuthor?.name ?? "",
      coAuthorRole: project.coAuthor?.role ?? "",
      coAuthorLinkedin: project.coAuthor?.linkedinUrl ?? "",
      mediaUrl: project.media?.src ?? "",
      mediaAlt: project.media?.alt ?? "",
      visualType: project.abstractVisual.type,
      accentColor: project.abstractVisual.accentColor,
      enTitle: project.translations?.en?.title ?? "",
      enTagline: project.translations?.en?.tagline ?? "",
      enProblem: project.translations?.en?.problem ?? "",
      enSolution: project.translations?.en?.solution ?? "",
      enMetrics: project.translations?.en?.metrics ?? "",
      ptTitle: project.translations?.pt?.title ?? "",
      ptTagline: project.translations?.pt?.tagline ?? "",
      ptProblem: project.translations?.pt?.problem ?? "",
      ptSolution: project.translations?.pt?.solution ?? "",
      ptMetrics: project.translations?.pt?.metrics ?? "",
    });
    setShowForm(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const publicUrl = await uploadPortfolioMedia(file, "projects");
      setForm((prev) => ({
        ...prev,
        mediaUrl: publicUrl,
        mediaAlt: prev.mediaAlt || prev.title || file.name,
      }));
      toast.success("Imagen subida a Supabase Storage");
    } catch (err) {
      toast.error("Error subiendo imagen", {
        description: err instanceof Error ? err.message : "Intentá nuevamente.",
      });
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const saveProjectToSupabase = async (
    project: Project,
    replaceId?: string
  ) => {
    const supabase = getSupabaseClient();
    if (!supabase) return;

    setSaving(true);
    try {
      if (replaceId) {
        const { error: unfeatureErr } = await supabase
          .from("projects")
          .update({ featured: false })
          .eq("id", replaceId);

        if (unfeatureErr) {
          toast.error("Error reemplazando destacado", {
            description: unfeatureErr.message,
          });
          setSaving(false);
          return;
        }
      }

      const existingIndex = projects.findIndex((p) => p.id === project.id);
      const sortOrder = existingIndex >= 0 ? existingIndex : projects.length;
      const row = mapProjectToRow(project, sortOrder);
      const { error } = await supabase
        .from("projects")
        .upsert(row, { onConflict: "id" });

      if (error) {
        toast.error("Error al guardar proyecto", { description: error.message });
        return;
      }

      toast.success(
        replaceId
          ? "Destacado reemplazado correctamente"
          : editingId
          ? "Proyecto actualizado"
          : "Proyecto creado"
      );
      setShowForm(false);
      setEditingId(null);
      setPendingFeaturedProject(null);
      setSelectedReplaceId("");
      loadProjects();
    } finally {
      setSaving(false);
    }
  };

  const handleQuickToggleFeatured = async (proj: Project) => {
    if (proj.featured) {
      await saveProjectToSupabase({ ...proj, featured: false });
      return;
    }

    const otherFeatured = projects.filter((p) => p.featured && p.id !== proj.id);
    if (otherFeatured.length >= MAX_FEATURED_PROJECTS) {
      setSelectedReplaceId(otherFeatured[0].id);
      setPendingFeaturedProject({
        project: { ...proj, featured: true },
        isQuickToggle: true,
      });
      return;
    }

    await saveProjectToSupabase({ ...proj, featured: true });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const finalId = (editingId || form.id || slugify(form.title)).trim();
    if (!finalId || !form.title.trim()) {
      toast.error("El título es obligatorio");
      return;
    }

    if (
      !form.enTitle.trim() ||
      !form.enTagline.trim() ||
      !form.ptTitle.trim() ||
      !form.ptTagline.trim()
    ) {
      toast.error("Faltan traducciones (EN / PT)", {
        description:
          "Completá al menos el Título y Subtítulo en English (EN) y Português (PT) para que el proyecto se traduzca en todo el sitio.",
      });
      return;
    }

    const project: Project = {
      id: finalId,
      title: form.title.trim(),
      category: form.category,
      status: form.status,
      tagline: form.tagline.trim(),
      problem: form.problem.trim(),
      solution: form.solution.trim(),
      metrics: form.metrics.trim() || undefined,
      tags: form.tagsText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      featured: form.featured,
      span: form.span,
      githubUrl: form.githubUrl.trim() || undefined,
      demoUrl: form.demoUrl.trim() || undefined,
      youtubeUrl: form.youtubeUrl.trim() || undefined,
      repoStatus: form.repoStatus,
      coAuthor: form.coAuthorName.trim()
        ? {
            name: form.coAuthorName.trim(),
            role: form.coAuthorRole.trim() || "Colaborador",
            linkedinUrl: form.coAuthorLinkedin.trim() || undefined,
          }
        : undefined,
      media: form.mediaUrl.trim()
        ? {
            type: "image",
            src: form.mediaUrl.trim(),
            alt: form.mediaAlt.trim() || form.title.trim(),
          }
        : undefined,
      abstractVisual: {
        type: form.visualType,
        accentColor: form.accentColor || "#10B981",
      },
      translations: {
        en: {
          title: form.enTitle.trim() || undefined,
          tagline: form.enTagline.trim() || undefined,
          problem: form.enProblem.trim() || undefined,
          solution: form.enSolution.trim() || undefined,
          metrics: form.enMetrics.trim() || undefined,
        },
        pt: {
          title: form.ptTitle.trim() || undefined,
          tagline: form.ptTagline.trim() || undefined,
          problem: form.ptProblem.trim() || undefined,
          solution: form.ptSolution.trim() || undefined,
          metrics: form.ptMetrics.trim() || undefined,
        },
      },
    };

    const otherFeatured = projects.filter((p) => p.featured && p.id !== project.id);
    if (project.featured && otherFeatured.length >= MAX_FEATURED_PROJECTS) {
      setSelectedReplaceId(otherFeatured[0].id);
      setPendingFeaturedProject({ project, isQuickToggle: false });
      return;
    }

    await saveProjectToSupabase(project);
  };

  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`¿Eliminar el proyecto "${title}"?`)) return;
    const supabase = getSupabaseClient();
    if (!supabase) return;

    const { error } = await supabase.from("projects").delete().eq("id", id);
    if (error) {
      toast.error("Error eliminando proyecto", { description: error.message });
      return;
    }

    toast.success("Proyecto eliminado");
    loadProjects();
  };

  return (
    <section aria-label="Gestión de proyectos" className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="text-xl font-bold tracking-tight">Proyectos ({projects.length})</h2>
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono border ${
                featuredProjects.length >= MAX_FEATURED_PROJECTS
                  ? "bg-amber-400/10 border-amber-400/30 text-amber-400"
                  : "bg-accent-muted border-accent/25 text-accent"
              }`}
            >
              <Star className="w-3 h-3" aria-hidden="true" />
              <span>
                Destacados: {featuredProjects.length} / {MAX_FEATURED_PROJECTS}
              </span>
            </span>
          </div>
          <p className="text-xs font-mono text-muted mt-1">
            Se muestran en la Home (máx. {MAX_FEATURED_PROJECTS}) y en /studio. Si se llena, elegís cuál reemplazar.
          </p>
        </div>

        <button
          type="button"
          onClick={startNew}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-accent text-background text-sm font-semibold hover:bg-accent/90 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Nuevo Proyecto</span>
        </button>
      </div>

      {/* Form Modal / Drawer */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="p-6 sm:p-8 rounded-3xl bg-surface border border-border space-y-6"
        >
          <div className="flex items-center justify-between border-b border-border pb-4">
            <h3 className="text-lg font-bold">
              {editingId ? "Editar Proyecto" : "Crear Nuevo Proyecto"}
            </h3>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              aria-label="Cerrar formulario"
              className="p-2 rounded-lg text-muted hover:text-foreground hover:bg-background cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="proj-title" className="text-xs font-mono text-foreground">
                Nombre / Título *
              </label>
              <input
                id="proj-title"
                required
                value={form.title}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    title: e.target.value,
                    id: editingId ? prev.id : slugify(e.target.value),
                  }))
                }
                placeholder="Ej. Just Breathe — Hábitos & Sueño"
                className="px-3.5 py-2.5 rounded-xl bg-background border border-border text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="proj-id" className="text-xs font-mono text-foreground">
                Slug / ID *
              </label>
              <input
                id="proj-id"
                required
                disabled={Boolean(editingId)}
                value={form.id}
                onChange={(e) => setForm((prev) => ({ ...prev, id: slugify(e.target.value) }))}
                placeholder="just-breathe"
                className="px-3.5 py-2.5 rounded-xl bg-background border border-border text-sm font-mono text-foreground disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="proj-category" className="text-xs font-mono text-foreground">
                Categoría
              </label>
              <select
                id="proj-category"
                value={form.category}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, category: e.target.value as ProjectCategory }))
                }
                className="px-3.5 py-2.5 rounded-xl bg-background border border-border text-sm text-foreground"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="proj-status" className="text-xs font-mono text-foreground">
                Estado
              </label>
              <select
                id="proj-status"
                value={form.status}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, status: e.target.value as Project["status"] }))
                }
                className="px-3.5 py-2.5 rounded-xl bg-background border border-border text-sm text-foreground"
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="proj-tagline" className="text-xs font-mono text-foreground">
              Subtítulo corto (Tagline) *
            </label>
            <input
              id="proj-tagline"
              required
              value={form.tagline}
              onChange={(e) => setForm((prev) => ({ ...prev, tagline: e.target.value }))}
              placeholder="Resumen en una línea del impacto o propósito"
              className="px-3.5 py-2.5 rounded-xl bg-background border border-border text-sm text-foreground"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="proj-problem" className="text-xs font-mono text-foreground">
                Problema *
              </label>
              <textarea
                id="proj-problem"
                required
                rows={3}
                value={form.problem}
                onChange={(e) => setForm((prev) => ({ ...prev, problem: e.target.value }))}
                className="px-3.5 py-2.5 rounded-xl bg-background border border-border text-sm text-foreground"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="proj-solution" className="text-xs font-mono text-foreground">
                Solución *
              </label>
              <textarea
                id="proj-solution"
                required
                rows={3}
                value={form.solution}
                onChange={(e) => setForm((prev) => ({ ...prev, solution: e.target.value }))}
                className="px-3.5 py-2.5 rounded-xl bg-background border border-border text-sm text-foreground"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="proj-metrics" className="text-xs font-mono text-foreground">
                Métrica destacada
              </label>
              <input
                id="proj-metrics"
                value={form.metrics}
                onChange={(e) => setForm((prev) => ({ ...prev, metrics: e.target.value }))}
                placeholder="Ej. 100/100 Lighthouse · 70% menos tiempo"
                className="px-3.5 py-2.5 rounded-xl bg-background border border-border text-sm text-foreground"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="proj-tags" className="text-xs font-mono text-foreground">
                Tags (separados por coma)
              </label>
              <input
                id="proj-tags"
                value={form.tagsText}
                onChange={(e) => setForm((prev) => ({ ...prev, tagsText: e.target.value }))}
                placeholder="Next.js, Python, Supabase, Tailwind"
                className="px-3.5 py-2.5 rounded-xl bg-background border border-border text-sm text-foreground"
              />
            </div>
          </div>

          {/* Image Upload */}
          <div className="p-4 rounded-2xl bg-background border border-border space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono text-foreground flex items-center gap-1.5">
                <ImageIcon className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                Imagen del proyecto (Supabase Storage o URL)
              </span>
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface hover:bg-surface-hover border border-border text-xs font-mono text-foreground cursor-pointer">
                {uploading ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-accent" aria-hidden="true" />
                ) : (
                  <Upload className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                )}
                <span>{uploading ? "Subiendo..." : "Subir imagen"}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={uploading}
                  className="sr-only"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                type="url"
                value={form.mediaUrl}
                onChange={(e) => setForm((prev) => ({ ...prev, mediaUrl: e.target.value }))}
                placeholder="https://... (se completa al subir)"
                aria-label="URL de imagen del proyecto"
                className="px-3.5 py-2 rounded-xl bg-surface border border-border text-xs font-mono text-foreground"
              />
              <input
                type="text"
                value={form.mediaAlt}
                onChange={(e) => setForm((prev) => ({ ...prev, mediaAlt: e.target.value }))}
                placeholder="Texto alternativo (alt) para accesibilidad"
                aria-label="Texto alternativo de la imagen"
                className="px-3.5 py-2 rounded-xl bg-surface border border-border text-xs text-foreground"
              />
            </div>

            {form.mediaUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={form.mediaUrl}
                alt={form.mediaAlt || "Vista previa"}
                className="w-full max-w-xs h-36 object-cover rounded-xl border border-border"
              />
            )}
          </div>

          {/* Co-Author */}
          <div className="p-4 rounded-2xl bg-background border border-border space-y-3">
            <span className="text-xs font-mono text-foreground block">
              Co-autor / Colaborador principal (opcional)
            </span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <input
                value={form.coAuthorName}
                onChange={(e) => setForm((prev) => ({ ...prev, coAuthorName: e.target.value }))}
                placeholder="Nombre (ej. Santiago Román)"
                aria-label="Nombre del co-autor"
                className="px-3 py-2 rounded-xl bg-surface border border-border text-xs text-foreground"
              />
              <input
                value={form.coAuthorRole}
                onChange={(e) => setForm((prev) => ({ ...prev, coAuthorRole: e.target.value }))}
                placeholder="Rol (ej. Co-desarrollador)"
                aria-label="Rol del co-autor"
                className="px-3 py-2 rounded-xl bg-surface border border-border text-xs text-foreground"
              />
              <input
                type="url"
                value={form.coAuthorLinkedin}
                onChange={(e) => setForm((prev) => ({ ...prev, coAuthorLinkedin: e.target.value }))}
                placeholder="LinkedIn URL"
                aria-label="LinkedIn del co-autor"
                className="px-3 py-2 rounded-xl bg-surface border border-border text-xs font-mono text-foreground"
              />
            </div>
          </div>

          {/* Links & Display options */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="proj-github" className="text-xs font-mono text-foreground">
                GitHub URL
              </label>
              <input
                id="proj-github"
                type="url"
                value={form.githubUrl}
                onChange={(e) => setForm((prev) => ({ ...prev, githubUrl: e.target.value }))}
                placeholder="https://github.com/Spukerrs/..."
                className="px-3 py-2 rounded-xl bg-background border border-border text-xs font-mono text-foreground"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="proj-demo" className="text-xs font-mono text-foreground">
                Demo / Web URL
              </label>
              <input
                id="proj-demo"
                type="url"
                value={form.demoUrl}
                onChange={(e) => setForm((prev) => ({ ...prev, demoUrl: e.target.value }))}
                placeholder="https://..."
                className="px-3 py-2 rounded-xl bg-background border border-border text-xs font-mono text-foreground"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="proj-youtube" className="text-xs font-mono text-foreground">
                YouTube URL (@Promptoprod)
              </label>
              <input
                id="proj-youtube"
                type="url"
                value={form.youtubeUrl}
                onChange={(e) => setForm((prev) => ({ ...prev, youtubeUrl: e.target.value }))}
                placeholder="https://www.youtube.com/watch?v=..."
                className="px-3 py-2 rounded-xl bg-background border border-border text-xs font-mono text-foreground"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="proj-repo-status" className="text-xs font-mono text-foreground">
                Visibilidad Repo
              </label>
              <select
                id="proj-repo-status"
                value={form.repoStatus}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    repoStatus: e.target.value as NonNullable<Project["repoStatus"]>,
                  }))
                }
                className="px-3 py-2 rounded-xl bg-background border border-border text-xs font-mono text-foreground"
              >
                {REPO_STATUSES.map((rs) => (
                  <option key={rs} value={rs}>
                    {rs}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="proj-visual" className="text-xs font-mono text-foreground">
                Visual fallback (sin imagen)
              </label>
              <select
                id="proj-visual"
                value={form.visualType}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    visualType: e.target.value as Project["abstractVisual"]["type"],
                  }))
                }
                className="px-3 py-2 rounded-xl bg-background border border-border text-xs font-mono text-foreground"
              >
                {VISUAL_TYPES.map((vt) => (
                  <option key={vt} value={vt}>
                    {vt}
                  </option>
                ))}
              </select>
            </div>

            <label className="inline-flex items-center gap-2.5 text-xs font-mono text-foreground pt-4 cursor-pointer">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm((prev) => ({ ...prev, featured: e.target.checked }))}
                className="w-4 h-4 accent-emerald-500 rounded"
              />
              <span>Destacar en /studio (Featured)</span>
            </label>
          </div>

          {/* EN / PT Translations (Required to keep ES / EN / PT in sync) */}
          <div className="p-4 rounded-2xl bg-background border border-border space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono text-foreground">
                  Traducciones (EN / PT) *
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-mono border ${
                    form.enTitle.trim() && form.enTagline.trim()
                      ? "bg-accent-muted border-accent/25 text-accent"
                      : "bg-amber-400/10 border-amber-400/30 text-amber-400"
                  }`}
                >
                  EN {form.enTitle.trim() && form.enTagline.trim() ? "✓" : "pendiente"}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-mono border ${
                    form.ptTitle.trim() && form.ptTagline.trim()
                      ? "bg-accent-muted border-accent/25 text-accent"
                      : "bg-amber-400/10 border-amber-400/30 text-amber-400"
                  }`}
                >
                  PT {form.ptTitle.trim() && form.ptTagline.trim() ? "✓" : "pendiente"}
                </span>
              </div>
              <div className="inline-flex p-0.5 rounded-full bg-surface border border-border">
                <button
                  type="button"
                  onClick={() => setTranslationTab("en")}
                  className={`px-3 py-1 rounded-full text-[11px] font-mono cursor-pointer transition-colors ${
                    translationTab === "en"
                      ? "bg-accent text-background font-semibold"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  English (EN)
                </button>
                <button
                  type="button"
                  onClick={() => setTranslationTab("pt")}
                  className={`px-3 py-1 rounded-full text-[11px] font-mono cursor-pointer transition-colors ${
                    translationTab === "pt"
                      ? "bg-accent text-background font-semibold"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  Português (PT)
                </button>
              </div>
            </div>

            {translationTab === "en" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input
                  value={form.enTitle}
                  onChange={(e) => setForm((prev) => ({ ...prev, enTitle: e.target.value }))}
                  placeholder="Title (EN)"
                  aria-label="Project title in English"
                  className="px-3 py-2 rounded-xl bg-surface border border-border text-xs text-foreground"
                />
                <input
                  value={form.enTagline}
                  onChange={(e) => setForm((prev) => ({ ...prev, enTagline: e.target.value }))}
                  placeholder="Tagline (EN)"
                  aria-label="Project tagline in English"
                  className="px-3 py-2 rounded-xl bg-surface border border-border text-xs text-foreground"
                />
                <textarea
                  rows={2}
                  value={form.enProblem}
                  onChange={(e) => setForm((prev) => ({ ...prev, enProblem: e.target.value }))}
                  placeholder="Problem (EN)"
                  aria-label="Project problem in English"
                  className="px-3 py-2 rounded-xl bg-surface border border-border text-xs text-foreground"
                />
                <textarea
                  rows={2}
                  value={form.enSolution}
                  onChange={(e) => setForm((prev) => ({ ...prev, enSolution: e.target.value }))}
                  placeholder="Solution (EN)"
                  aria-label="Project solution in English"
                  className="px-3 py-2 rounded-xl bg-surface border border-border text-xs text-foreground"
                />
                <input
                  value={form.enMetrics}
                  onChange={(e) => setForm((prev) => ({ ...prev, enMetrics: e.target.value }))}
                  placeholder="Metrics (EN)"
                  aria-label="Project metrics in English"
                  className="md:col-span-2 px-3 py-2 rounded-xl bg-surface border border-border text-xs text-foreground"
                />
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input
                  value={form.ptTitle}
                  onChange={(e) => setForm((prev) => ({ ...prev, ptTitle: e.target.value }))}
                  placeholder="Título (PT)"
                  aria-label="Título do projeto em Português"
                  className="px-3 py-2 rounded-xl bg-surface border border-border text-xs text-foreground"
                />
                <input
                  value={form.ptTagline}
                  onChange={(e) => setForm((prev) => ({ ...prev, ptTagline: e.target.value }))}
                  placeholder="Subtítulo / Tagline (PT)"
                  aria-label="Tagline do projeto em Português"
                  className="px-3 py-2 rounded-xl bg-surface border border-border text-xs text-foreground"
                />
                <textarea
                  rows={2}
                  value={form.ptProblem}
                  onChange={(e) => setForm((prev) => ({ ...prev, ptProblem: e.target.value }))}
                  placeholder="Problema (PT)"
                  aria-label="Problema do projeto em Português"
                  className="px-3 py-2 rounded-xl bg-surface border border-border text-xs text-foreground"
                />
                <textarea
                  rows={2}
                  value={form.ptSolution}
                  onChange={(e) => setForm((prev) => ({ ...prev, ptSolution: e.target.value }))}
                  placeholder="Solução (PT)"
                  aria-label="Solução do projeto em Português"
                  className="px-3 py-2 rounded-xl bg-surface border border-border text-xs text-foreground"
                />
                <input
                  value={form.ptMetrics}
                  onChange={(e) => setForm((prev) => ({ ...prev, ptMetrics: e.target.value }))}
                  placeholder="Métricas (PT)"
                  aria-label="Métricas do projeto em Português"
                  className="md:col-span-2 px-3 py-2 rounded-xl bg-surface border border-border text-xs text-foreground"
                />
              </div>
            )}
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-border">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 py-2.5 rounded-xl bg-background border border-border text-sm text-muted hover:text-foreground cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent text-background text-sm font-semibold hover:bg-accent/90 disabled:opacity-60 cursor-pointer"
            >
              {saving ? (
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              ) : (
                <Save className="w-4 h-4" aria-hidden="true" />
              )}
              <span>{editingId ? "Guardar Cambios" : "Publicar Proyecto"}</span>
            </button>
          </div>
        </form>
      )}

      {/* Projects list */}
      {loading ? (
        <div className="py-12 text-center text-sm font-mono text-muted">
          Cargando proyectos...
        </div>
      ) : projects.length === 0 ? (
        <div className="p-10 rounded-3xl bg-surface border border-border text-center space-y-2">
          <p className="text-sm font-medium text-foreground">
            Todavía no hay proyectos en Supabase.
          </p>
          <p className="text-xs font-mono text-muted">
            Usá &quot;Importar portfolio.ts&quot; arriba para cargar tus proyectos actuales o creá uno nuevo.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((proj) => (
            <article
              key={proj.id}
              className="p-5 rounded-2xl bg-surface border border-border flex flex-col justify-between gap-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[11px] font-mono text-muted">{proj.category}</span>
                    {proj.featured && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-accent-muted text-accent text-[10px] font-mono">
                        <Star className="w-2.5 h-2.5" aria-hidden="true" />
                        Studio
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-bold text-foreground truncate">{proj.title}</h3>
                  <p className="text-xs text-muted line-clamp-2 mt-1">{proj.tagline}</p>
                </div>

                {proj.media?.src && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={proj.media.src}
                    alt={proj.media.alt || proj.title}
                    className="w-16 h-16 rounded-xl object-cover border border-border shrink-0"
                  />
                )}
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-border/60">
                <span className="text-[11px] font-mono text-muted">{proj.status}</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleQuickToggleFeatured(proj)}
                    disabled={saving}
                    aria-label={proj.featured ? `Quitar destacado de ${proj.title}` : `Destacar ${proj.title}`}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-mono cursor-pointer transition-colors ${
                      proj.featured
                        ? "bg-accent-muted border-accent/30 text-accent"
                        : "bg-background border-border hover:border-border-hover text-muted hover:text-foreground"
                    }`}
                  >
                    <Star className={`w-3 h-3 ${proj.featured ? "fill-current" : ""}`} aria-hidden="true" />
                    <span>{proj.featured ? "Destacado" : "Destacar"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => startEdit(proj)}
                    aria-label={`Editar ${proj.title}`}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-background border border-border hover:border-border-hover text-xs font-mono text-foreground cursor-pointer"
                  >
                    <Pencil className="w-3 h-3" aria-hidden="true" />
                    <span>Editar</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(proj.id, proj.title)}
                    aria-label={`Eliminar ${proj.title}`}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-background border border-border hover:border-red-500/40 text-xs font-mono text-muted hover:text-red-400 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" aria-hidden="true" />
                    <span>Eliminar</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Replacement Modal when Featured Limit (5) is reached */}
      {pendingFeaturedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="replace-featured-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        >
          <div className="w-full max-w-lg p-6 rounded-3xl bg-surface border border-border shadow-2xl space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-amber-400 mb-1">
                  <Star className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Límite alcanzado ({MAX_FEATURED_PROJECTS}/{MAX_FEATURED_PROJECTS})</span>
                </span>
                <h3 id="replace-featured-title" className="text-lg font-bold text-foreground">
                  ¿Cuál proyecto destacado querés reemplazar?
                </h3>
                <p className="text-xs text-muted mt-1">
                  Elegí cuál sale de destacados para darle lugar a{" "}
                  <strong className="text-foreground">{pendingFeaturedProject.project.title}</strong>.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPendingFeaturedProject(null)}
                aria-label="Cancelar reemplazo"
                className="p-2 rounded-lg text-muted hover:text-foreground hover:bg-background cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
              {featuredProjects
                .filter((p) => p.id !== pendingFeaturedProject.project.id)
                .map((fp) => {
                  const selected = selectedReplaceId === fp.id;
                  return (
                    <button
                      key={fp.id}
                      type="button"
                      onClick={() => setSelectedReplaceId(fp.id)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                        selected
                          ? "bg-accent-muted border-accent text-foreground"
                          : "bg-background border-border hover:border-border-hover text-muted hover:text-foreground"
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-foreground truncate">{fp.title}</p>
                        <p className="text-[11px] font-mono text-muted truncate">{fp.category} · {fp.status}</p>
                      </div>
                      <span
                        className={`w-4 h-4 rounded-full border shrink-0 ${
                          selected ? "bg-accent border-accent" : "border-border"
                        }`}
                      />
                    </button>
                  );
                })}
            </div>

            <div className="flex flex-wrap justify-end gap-2 pt-3 border-t border-border">
              {!pendingFeaturedProject.isQuickToggle && (
                <button
                  type="button"
                  disabled={saving}
                  onClick={() =>
                    saveProjectToSupabase({
                      ...pendingFeaturedProject.project,
                      featured: false,
                    })
                  }
                  className="px-4 py-2 rounded-xl bg-background border border-border text-xs font-mono text-muted hover:text-foreground cursor-pointer"
                >
                  Guardar sin destacar
                </button>
              )}
              <button
                type="button"
                onClick={() => setPendingFeaturedProject(null)}
                className="px-4 py-2 rounded-xl bg-background border border-border text-xs font-mono text-muted hover:text-foreground cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                disabled={saving || !selectedReplaceId}
                onClick={() =>
                  saveProjectToSupabase(
                    pendingFeaturedProject.project,
                    selectedReplaceId
                  )
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-accent text-background text-xs font-semibold hover:bg-accent/90 disabled:opacity-60 cursor-pointer"
              >
                {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />}
                <span>Reemplazar y Destacar</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
