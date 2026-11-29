import {
  portfolioData,
  type Collaboration,
  type Project,
  type ProjectCategory,
  type TeamMember,
} from "@/data/portfolio";
import { getSupabaseClient } from "@/lib/supabase/client";

export const MEDIA_BUCKET = "portfolio-media";
export const MAX_FEATURED_PROJECTS = 5;

export interface ProjectRow {
  id: string;
  title: string;
  category: ProjectCategory;
  tagline: string;
  problem: string;
  solution: string;
  metrics: string | null;
  tags: string[];
  status: Project["status"];
  featured: boolean;
  span: Project["span"];
  github_url: string | null;
  demo_url: string | null;
  youtube_url: string | null;
  repo_status: Project["repoStatus"] | null;
  co_author: TeamMember | null;
  media: Project["media"] | null;
  abstract_visual: Project["abstractVisual"] | null;
  translations?: Project["translations"] | null;
  sort_order: number;
}

export interface CollaborationRow {
  id: string;
  title: string;
  entity: string;
  role: string;
  period: string;
  summary: string;
  my_contribution: string;
  team: TeamMember[] | null;
  tags: string[];
  project_url: string | null;
  project_url_label: string | null;
  image_url: string | null;
  blog_slug: string | null;
  sort_order: number;
}

export function mapRowToProject(row: ProjectRow): Project {
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    tagline: row.tagline,
    problem: row.problem,
    solution: row.solution,
    metrics: row.metrics ?? undefined,
    tags: Array.isArray(row.tags) ? row.tags : [],
    status: row.status,
    featured: Boolean(row.featured),
    span: row.span === "md:col-span-2" ? "md:col-span-2" : "md:col-span-1",
    githubUrl: row.github_url ?? undefined,
    demoUrl: row.demo_url ?? undefined,
    youtubeUrl: row.youtube_url ?? undefined,
    repoStatus: row.repo_status ?? undefined,
    coAuthor: row.co_author ?? undefined,
    media: row.media ?? undefined,
    abstractVisual: row.abstract_visual ?? {
      type: "web-remaster",
      accentColor: "#10B981",
    },
    translations: row.translations ?? undefined,
  };
}

export function mapProjectToRow(project: Project, sortOrder = 0): ProjectRow {
  return {
    id: project.id,
    title: project.title,
    category: project.category,
    tagline: project.tagline,
    problem: project.problem,
    solution: project.solution,
    metrics: project.metrics?.trim() || null,
    tags: project.tags,
    status: project.status,
    featured: project.featured,
    span: project.span,
    github_url: project.githubUrl?.trim() || null,
    demo_url: project.demoUrl?.trim() || null,
    youtube_url: project.youtubeUrl?.trim() || null,
    repo_status: project.repoStatus ?? "public",
    co_author: project.coAuthor?.name?.trim() ? project.coAuthor : null,
    media: project.media?.src?.trim() ? project.media : null,
    abstract_visual: project.abstractVisual,
    translations: project.translations ?? {},
    sort_order: sortOrder,
  };
}

export function mapRowToCollaboration(row: CollaborationRow): Collaboration {
  return {
    id: row.id,
    title: row.title,
    entity: row.entity,
    role: row.role,
    period: row.period,
    summary: row.summary,
    myContribution: row.my_contribution,
    team: Array.isArray(row.team) && row.team.length > 0 ? row.team : undefined,
    tags: Array.isArray(row.tags) ? row.tags : [],
    projectUrl: row.project_url ?? undefined,
    projectUrlLabel: row.project_url_label ?? undefined,
    blogSlug: row.blog_slug ?? undefined,
  };
}

export function mapCollaborationToRow(
  collab: Collaboration,
  sortOrder = 0,
  imageUrl?: string
): CollaborationRow {
  return {
    id: collab.id,
    title: collab.title,
    entity: collab.entity,
    role: collab.role,
    period: collab.period,
    summary: collab.summary,
    my_contribution: collab.myContribution,
    team: collab.team && collab.team.length > 0 ? collab.team : [],
    tags: collab.tags,
    project_url: collab.projectUrl?.trim() || null,
    project_url_label: collab.projectUrlLabel?.trim() || null,
    image_url: imageUrl?.trim() || null,
    blog_slug: collab.blogSlug?.trim() || null,
    sort_order: sortOrder,
  };
}

export async function fetchLiveProjects(): Promise<Project[]> {
  const supabase = getSupabaseClient();
  if (!supabase) return portfolioData.projects;

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error || !data || data.length === 0) {
    return portfolioData.projects;
  }

  return (data as ProjectRow[]).map(mapRowToProject);
}

export async function fetchLiveCollaborations(): Promise<Collaboration[]> {
  const supabase = getSupabaseClient();
  if (!supabase) return portfolioData.collaborations;

  const { data, error } = await supabase
    .from("collaborations")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error || !data || data.length === 0) {
    return portfolioData.collaborations;
  }

  return (data as CollaborationRow[]).map(mapRowToCollaboration);
}

export async function uploadPortfolioMedia(
  file: File,
  folder: "projects" | "collaborations"
): Promise<string> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    throw new Error("Supabase no está configurado.");
  }

  const maxSizeBytes = 10 * 1024 * 1024; // 10MB
  if (file.size > maxSizeBytes) {
    throw new Error("El archivo supera el límite de 10 MB.");
  }

  const ext = file.name.split(".").pop()?.toLowerCase() || "webp";
  const safeName = file.name
    .replace(/\.[^/.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, "-")
    .slice(0, 48);
  const path = `${folder}/${Date.now()}-${safeName || "media"}.${ext}`;

  const { error } = await supabase.storage.from(MEDIA_BUCKET).upload(path, file, {
    cacheControl: "3600",
    upsert: false,
  });

  if (error) {
    throw new Error(`Error al subir archivo: ${error.message}`);
  }

  const { data } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path);
  return data.publicUrl;
}

export async function seedInitialPortfolioData(): Promise<{
  projectsCount: number;
  collaborationsCount: number;
}> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    throw new Error("Supabase no está configurado.");
  }

  const projectRows = portfolioData.projects.map((p, index) =>
    mapProjectToRow(p, index)
  );
  const collabRows = portfolioData.collaborations.map((c, index) =>
    mapCollaborationToRow(c, index)
  );

  const { error: projErr } = await supabase
    .from("projects")
    .upsert(projectRows, { onConflict: "id" });
  if (projErr) {
    throw new Error(`Error importando proyectos: ${projErr.message}`);
  }

  const { error: collabErr } = await supabase
    .from("collaborations")
    .upsert(collabRows, { onConflict: "id" });
  if (collabErr) {
    throw new Error(`Error importando colaboraciones: ${collabErr.message}`);
  }

  return {
    projectsCount: projectRows.length,
    collaborationsCount: collabRows.length,
  };
}
