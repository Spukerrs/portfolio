"use client";

import { useState, useEffect, useCallback, type FormEvent } from "react";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, Loader2, X, Save, UserPlus } from "lucide-react";
import type { Collaboration, TeamMember } from "@/data/portfolio";
import { getSupabaseClient } from "@/lib/supabase/client";
import {
  mapCollaborationToRow,
  mapRowToCollaboration,
  type CollaborationRow,
} from "@/lib/supabase/portfolio-service";

interface CollabFormState {
  id: string;
  title: string;
  entity: string;
  role: string;
  period: string;
  summary: string;
  myContribution: string;
  tagsText: string;
  projectUrl: string;
  projectUrlLabel: string;
  team: TeamMember[];
}

const EMPTY_COLLAB: CollabFormState = {
  id: "",
  title: "",
  entity: "",
  role: "",
  period: "",
  summary: "",
  myContribution: "",
  tagsText: "Trabajo en Equipo, Arquitectura",
  projectUrl: "",
  projectUrlLabel: "",
  team: [],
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

export function AdminCollaborationsPanel({ refreshKey }: { refreshKey: number }) {
  const [items, setItems] = useState<Collaboration[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<CollabFormState>(EMPTY_COLLAB);
  const [saving, setSaving] = useState(false);

  const loadCollaborations = useCallback(async () => {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    const { data, error } = await supabase
      .from("collaborations")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error) {
      toast.error("Error cargando colaboraciones", { description: error.message });
    } else {
      setItems(((data as CollaborationRow[]) ?? []).map(mapRowToCollaboration));
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    let active = true;
    const supabase = getSupabaseClient();
    if (!supabase) return;

    supabase
      .from("collaborations")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (!active) return;
        if (error) {
          toast.error("Error cargando colaboraciones", { description: error.message });
        } else {
          setItems(((data as CollaborationRow[]) ?? []).map(mapRowToCollaboration));
        }
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [refreshKey]);

  const startNew = () => {
    setEditingId(null);
    setForm(EMPTY_COLLAB);
    setShowForm(true);
  };

  const startEdit = (collab: Collaboration) => {
    setEditingId(collab.id);
    setForm({
      id: collab.id,
      title: collab.title,
      entity: collab.entity,
      role: collab.role,
      period: collab.period,
      summary: collab.summary,
      myContribution: collab.myContribution,
      tagsText: collab.tags.join(", "),
      projectUrl: collab.projectUrl ?? "",
      projectUrlLabel: collab.projectUrlLabel ?? "",
      team: collab.team ?? [],
    });
    setShowForm(true);
  };

  const addTeamMember = () => {
    setForm((prev) => ({
      ...prev,
      team: [...prev.team, { name: "", role: "Co-creador", linkedinUrl: "" }],
    }));
  };

  const updateTeamMember = (index: number, field: keyof TeamMember, value: string) => {
    setForm((prev) => ({
      ...prev,
      team: prev.team.map((member, i) =>
        i === index ? { ...member, [field]: value } : member
      ),
    }));
  };

  const removeTeamMember = (index: number) => {
    setForm((prev) => ({
      ...prev,
      team: prev.team.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const supabase = getSupabaseClient();
    if (!supabase) return;

    const finalId = (editingId || form.id || slugify(form.title)).trim();
    if (!finalId || !form.title.trim()) {
      toast.error("El título es obligatorio");
      return;
    }

    const cleanTeam = form.team
      .filter((m) => m.name.trim())
      .map((m) => ({
        name: m.name.trim(),
        role: m.role.trim() || "Colaborador",
        linkedinUrl: m.linkedinUrl?.trim() || undefined,
      }));

    const collab: Collaboration = {
      id: finalId,
      title: form.title.trim(),
      entity: form.entity.trim(),
      role: form.role.trim(),
      period: form.period.trim(),
      summary: form.summary.trim(),
      myContribution: form.myContribution.trim(),
      tags: form.tagsText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      projectUrl: form.projectUrl.trim() || undefined,
      projectUrlLabel: form.projectUrlLabel.trim() || undefined,
      team: cleanTeam.length > 0 ? cleanTeam : undefined,
    };

    setSaving(true);
    const row = mapCollaborationToRow(collab, items.length);
    const { error } = await supabase
      .from("collaborations")
      .upsert(row, { onConflict: "id" });
    setSaving(false);

    if (error) {
      toast.error("Error al guardar colaboración", { description: error.message });
      return;
    }

    toast.success(editingId ? "Colaboración actualizada" : "Colaboración creada");
    setShowForm(false);
    setEditingId(null);
    loadCollaborations();
  };

  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`¿Eliminar la colaboración "${title}"?`)) return;
    const supabase = getSupabaseClient();
    if (!supabase) return;

    const { error } = await supabase.from("collaborations").delete().eq("id", id);
    if (error) {
      toast.error("Error eliminando colaboración", { description: error.message });
      return;
    }

    toast.success("Colaboración eliminada");
    loadCollaborations();
  };

  return (
    <section aria-label="Gestión de colaboraciones" className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight">
            Colaboraciones ({items.length})
          </h2>
          <p className="text-xs font-mono text-muted">
            Proyectos en equipo, clientes, organizaciones y colaboradores con LinkedIn.
          </p>
        </div>

        <button
          type="button"
          onClick={startNew}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-accent text-background text-sm font-semibold hover:bg-accent/90 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Nueva Colaboración</span>
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="p-6 sm:p-8 rounded-3xl bg-surface border border-border space-y-5"
        >
          <div className="flex items-center justify-between border-b border-border pb-4">
            <h3 className="text-lg font-bold">
              {editingId ? "Editar Colaboración" : "Nueva Colaboración"}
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
              <label htmlFor="col-title" className="text-xs font-mono text-foreground">
                Título *
              </label>
              <input
                id="col-title"
                required
                value={form.title}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    title: e.target.value,
                    id: editingId ? prev.id : slugify(e.target.value),
                  }))
                }
                className="px-3.5 py-2.5 rounded-xl bg-background border border-border text-sm text-foreground"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="col-entity" className="text-xs font-mono text-foreground">
                Entidad / Cliente / Institución *
              </label>
              <input
                id="col-entity"
                required
                value={form.entity}
                onChange={(e) => setForm((prev) => ({ ...prev, entity: e.target.value }))}
                className="px-3.5 py-2.5 rounded-xl bg-background border border-border text-sm text-foreground"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="col-role" className="text-xs font-mono text-foreground">
                Tu Rol *
              </label>
              <input
                id="col-role"
                required
                value={form.role}
                onChange={(e) => setForm((prev) => ({ ...prev, role: e.target.value }))}
                className="px-3.5 py-2.5 rounded-xl bg-background border border-border text-sm text-foreground"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="col-period" className="text-xs font-mono text-foreground">
                Período *
              </label>
              <input
                id="col-period"
                required
                value={form.period}
                onChange={(e) => setForm((prev) => ({ ...prev, period: e.target.value }))}
                placeholder="Ej. Agosto 2026 - Presente"
                className="px-3.5 py-2.5 rounded-xl bg-background border border-border text-sm text-foreground"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="col-summary" className="text-xs font-mono text-foreground">
                Resumen *
              </label>
              <textarea
                id="col-summary"
                required
                rows={3}
                value={form.summary}
                onChange={(e) => setForm((prev) => ({ ...prev, summary: e.target.value }))}
                className="px-3.5 py-2.5 rounded-xl bg-background border border-border text-sm text-foreground"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="col-contrib" className="text-xs font-mono text-foreground">
                Mi Contribución *
              </label>
              <textarea
                id="col-contrib"
                required
                rows={3}
                value={form.myContribution}
                onChange={(e) => setForm((prev) => ({ ...prev, myContribution: e.target.value }))}
                className="px-3.5 py-2.5 rounded-xl bg-background border border-border text-sm text-foreground"
              />
            </div>
          </div>

          {/* Dynamic Team Members */}
          <div className="p-4 rounded-2xl bg-background border border-border space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-foreground">
                Personas con las que colaboraste ({form.team.length})
              </span>
              <button
                type="button"
                onClick={addTeamMember}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface hover:bg-surface-hover border border-border text-xs font-mono text-accent cursor-pointer"
              >
                <UserPlus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Agregar persona</span>
              </button>
            </div>

            {form.team.map((member, index) => (
              <div key={index} className="grid grid-cols-1 md:grid-cols-12 gap-2 items-center">
                <input
                  value={member.name}
                  onChange={(e) => updateTeamMember(index, "name", e.target.value)}
                  placeholder="Nombre completo"
                  aria-label={`Nombre del colaborador ${index + 1}`}
                  className="md:col-span-4 px-3 py-2 rounded-xl bg-surface border border-border text-xs text-foreground"
                />
                <input
                  value={member.role}
                  onChange={(e) => updateTeamMember(index, "role", e.target.value)}
                  placeholder="Rol"
                  aria-label={`Rol del colaborador ${index + 1}`}
                  className="md:col-span-3 px-3 py-2 rounded-xl bg-surface border border-border text-xs text-foreground"
                />
                <input
                  type="url"
                  value={member.linkedinUrl ?? ""}
                  onChange={(e) => updateTeamMember(index, "linkedinUrl", e.target.value)}
                  placeholder="LinkedIn URL"
                  aria-label={`LinkedIn del colaborador ${index + 1}`}
                  className="md:col-span-4 px-3 py-2 rounded-xl bg-surface border border-border text-xs font-mono text-foreground"
                />
                <button
                  type="button"
                  onClick={() => removeTeamMember(index)}
                  aria-label={`Quitar colaborador ${index + 1}`}
                  className="md:col-span-1 p-2 rounded-lg text-muted hover:text-red-400 hover:bg-surface cursor-pointer justify-self-end"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="col-tags" className="text-xs font-mono text-foreground">
                Tags (coma-separados)
              </label>
              <input
                id="col-tags"
                value={form.tagsText}
                onChange={(e) => setForm((prev) => ({ ...prev, tagsText: e.target.value }))}
                className="px-3 py-2 rounded-xl bg-background border border-border text-xs text-foreground"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="col-url" className="text-xs font-mono text-foreground">
                Link del proyecto
              </label>
              <input
                id="col-url"
                type="url"
                value={form.projectUrl}
                onChange={(e) => setForm((prev) => ({ ...prev, projectUrl: e.target.value }))}
                placeholder="https://..."
                className="px-3 py-2 rounded-xl bg-background border border-border text-xs font-mono text-foreground"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="col-url-label" className="text-xs font-mono text-foreground">
                Texto del botón
              </label>
              <input
                id="col-url-label"
                value={form.projectUrlLabel}
                onChange={(e) => setForm((prev) => ({ ...prev, projectUrlLabel: e.target.value }))}
                placeholder="Ver prototipo"
                className="px-3 py-2 rounded-xl bg-background border border-border text-xs text-foreground"
              />
            </div>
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
              <span>{editingId ? "Guardar Cambios" : "Publicar Colaboración"}</span>
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="py-12 text-center text-sm font-mono text-muted">
          Cargando colaboraciones...
        </div>
      ) : items.length === 0 ? (
        <div className="p-10 rounded-3xl bg-surface border border-border text-center space-y-2">
          <p className="text-sm font-medium text-foreground">
            Todavía no hay colaboraciones en Supabase.
          </p>
          <p className="text-xs font-mono text-muted">
            Usá &quot;Importar portfolio.ts&quot; o creá una nueva colaboración.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((col) => (
            <article
              key={col.id}
              className="p-5 rounded-2xl bg-surface border border-border flex flex-col justify-between gap-4"
            >
              <div>
                <span className="text-[11px] font-mono text-accent">{col.period}</span>
                <h3 className="text-base font-bold text-foreground mt-1">{col.title}</h3>
                <p className="text-xs text-muted mt-0.5">{col.entity}</p>
                {col.team && col.team.length > 0 && (
                  <p className="text-[11px] font-mono text-muted mt-2">
                    Equipo: {col.team.map((m) => m.name).join(", ")}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-border/60">
                <span className="text-[11px] font-mono text-muted">{col.role}</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => startEdit(col)}
                    aria-label={`Editar ${col.title}`}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-background border border-border hover:border-border-hover text-xs font-mono text-foreground cursor-pointer"
                  >
                    <Pencil className="w-3 h-3" aria-hidden="true" />
                    <span>Editar</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(col.id, col.title)}
                    aria-label={`Eliminar ${col.title}`}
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
    </section>
  );
}
