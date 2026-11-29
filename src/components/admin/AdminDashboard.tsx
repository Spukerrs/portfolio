"use client";

import { useState, useEffect, type FormEvent } from "react";
import Link from "next/link";
import type { Session } from "@supabase/supabase-js";
import { toast } from "sonner";
import {
  Lock,
  LogOut,
  FolderKanban,
  Users2,
  Database,
  ArrowUpRight,
  Copy,
  Check,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { seedInitialPortfolioData } from "@/lib/supabase/portfolio-service";
import { AdminProjectsPanel } from "@/components/admin/AdminProjectsPanel";
import { AdminCollaborationsPanel } from "@/components/admin/AdminCollaborationsPanel";

type AdminTab = "projects" | "collaborations";

const ENV_TEMPLATE = `NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=tu-publishable-key`;

export function AdminDashboard() {
  const configured = isSupabaseConfigured();
  const [session, setSession] = useState<Session | null>(null);
  const [loadingAuth, setLoadingAuth] = useState(configured);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submittingLogin, setSubmittingLogin] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>("projects");
  const [seeding, setSeeding] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [copiedEnv, setCopiedEnv] = useState(false);

  useEffect(() => {
    if (!configured) return;
    const supabase = getSupabaseClient();
    if (!supabase) return;

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoadingAuth(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [configured]);

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const supabase = getSupabaseClient();
    if (!supabase) return;

    setSubmittingLogin(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setSubmittingLogin(false);

    if (error) {
      toast.error("Credenciales inválidas", { description: error.message });
      return;
    }

    toast.success("Sesión iniciada correctamente");
    setPassword("");
  };

  const handleLogout = async () => {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    await supabase.auth.signOut();
    toast.info("Sesión cerrada");
  };

  const handleSeed = async () => {
    setSeeding(true);
    try {
      const { projectsCount, collaborationsCount } = await seedInitialPortfolioData();
      toast.success("Datos base importados a Supabase", {
        description: `${projectsCount} proyectos y ${collaborationsCount} colaboraciones sincronizados.`,
      });
      setRefreshKey((k) => k + 1);
    } catch (err) {
      toast.error("Error al importar datos", {
        description: err instanceof Error ? err.message : "Revisá las tablas y políticas RLS.",
      });
    } finally {
      setSeeding(false);
    }
  };

  const handleCopyEnv = async () => {
    try {
      await navigator.clipboard.writeText(ENV_TEMPLATE);
      setCopiedEnv(true);
      toast.success("Plantilla .env.local copiada");
      setTimeout(() => setCopiedEnv(false), 2000);
    } catch {
      toast.error("No se pudo copiar");
    }
  };

  // State 1: Supabase env vars not configured yet
  if (!configured) {
    return (
      <main className="min-h-screen bg-background text-foreground px-4 py-16 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="w-full max-w-2xl p-6 sm:p-10 rounded-3xl bg-surface border border-border">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-background border border-border text-xs font-mono text-accent mb-6">
            <Database className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Configuración de Supabase requerida</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
            Panel Administrativo — Portfolio & Studio
          </h1>
          <p className="text-sm text-muted leading-relaxed mb-6">
            Para activar el login, la base de datos y la subida de imágenes en{" "}
            <code className="font-mono text-foreground">/admin</code>, seguí estos 3 pasos:
          </p>

          <ol className="space-y-4 text-sm text-muted mb-8 list-decimal list-inside">
            <li>
              Creá un proyecto gratuito en{" "}
              <a
                href="https://supabase.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent underline underline-offset-4"
              >
                supabase.com
              </a>{" "}
              y ejecutá el script <code className="font-mono text-foreground">supabase/schema.sql</code> en el SQL Editor.
            </li>
            <li>
              En <strong>Authentication → Users</strong>, creá tu usuario administrador (email y contraseña).
            </li>
            <li>
              Agregá estas variables en <code className="font-mono text-foreground">.env.local</code> (local) y en{" "}
              <strong>Vercel → Settings → Environment Variables</strong> (producción):
            </li>
          </ol>

          <div className="relative p-4 rounded-xl bg-background border border-border font-mono text-xs text-foreground mb-6 overflow-x-auto">
            <pre>{ENV_TEMPLATE}</pre>
            <button
              type="button"
              onClick={handleCopyEnv}
              aria-label="Copiar variables de entorno"
              className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface border border-border hover:border-border-hover text-xs text-muted hover:text-foreground cursor-pointer"
            >
              {copiedEnv ? (
                <>
                  <Check className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                  <span>Copiado</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copiar</span>
                </>
              )}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-background border border-border hover:border-border-hover text-xs font-mono text-foreground transition-colors"
            >
              <span>← Volver al Portfolio</span>
            </Link>
            <Link
              href="/studio"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-accent-muted border border-accent/25 text-xs font-mono text-accent hover:bg-accent/20 transition-colors"
            >
              <span>Ver /studio</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </main>
    );
  }

  // State 2: Loading session
  if (loadingAuth) {
    return (
      <main className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="flex items-center gap-2 text-sm font-mono text-muted">
          <Loader2 className="w-4 h-4 animate-spin text-accent" aria-hidden="true" />
          <span>Verificando sesión...</span>
        </div>
      </main>
    );
  }

  // State 3: Unauthenticated login screen
  if (!session) {
    return (
      <main className="min-h-screen bg-background text-foreground px-4 py-16 flex items-center justify-center">
        <div className="w-full max-w-md p-6 sm:p-8 rounded-3xl bg-surface border border-border">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-background border border-border text-xs font-mono text-accent mb-5">
            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Acceso restringido</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight mb-2">Admin · shair.dev</h1>
          <p className="text-sm text-muted mb-6">
            Iniciá sesión con tu cuenta de Supabase Auth para administrar proyectos y colaboraciones.
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="admin-email" className="text-xs font-mono text-foreground">
                Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="cuello.shair@gmail.com"
                className="w-full px-4 py-3 rounded-xl bg-background border border-border text-sm text-foreground placeholder:text-muted-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="admin-password" className="text-xs font-mono text-foreground">
                Contraseña
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl bg-background border border-border text-sm text-foreground placeholder:text-muted-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              />
            </div>

            <button
              type="submit"
              disabled={submittingLogin}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-accent text-background text-sm font-semibold hover:bg-accent/90 disabled:opacity-60 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {submittingLogin ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Ingresando...</span>
                </>
              ) : (
                <span>Ingresar al Panel</span>
              )}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-border/60 flex justify-between text-xs font-mono text-muted">
            <Link href="/" className="hover:text-foreground transition-colors">
              ← Portfolio
            </Link>
            <Link href="/studio" className="hover:text-accent transition-colors">
              Studio ↗
            </Link>
          </div>
        </div>
      </main>
    );
  }

  // State 4: Authenticated CMS Dashboard
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-accent-muted border border-accent/25 text-xs font-mono text-accent">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Admin CMS</span>
            </span>
            <span className="text-xs font-mono text-muted hidden sm:inline">
              {session.user.email}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleSeed}
              disabled={seeding}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface hover:bg-surface-hover border border-border text-xs font-mono text-foreground transition-colors cursor-pointer disabled:opacity-60"
            >
              {seeding ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin text-accent" aria-hidden="true" />
              ) : (
                <Database className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
              )}
              <span>Importar portfolio.ts</span>
            </button>

            <Link
              href="/"
              className="px-3 py-1.5 rounded-xl bg-surface hover:bg-surface-hover border border-border text-xs font-mono text-muted hover:text-foreground transition-colors"
            >
              Portfolio ↗
            </Link>
            <Link
              href="/studio"
              className="px-3 py-1.5 rounded-xl bg-surface hover:bg-surface-hover border border-border text-xs font-mono text-muted hover:text-foreground transition-colors"
            >
              Studio ↗
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              aria-label="Cerrar sesión"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface hover:bg-red-500/10 border border-border hover:border-red-500/30 text-xs font-mono text-muted hover:text-red-400 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Salir</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Section Tabs */}
        <div
          role="tablist"
          aria-label="Secciones del panel administrativo"
          className="inline-flex p-1 rounded-2xl bg-surface border border-border mb-8"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "projects"}
            onClick={() => setActiveTab("projects")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
              activeTab === "projects"
                ? "bg-accent text-background font-semibold"
                : "text-muted hover:text-foreground"
            }`}
          >
            <FolderKanban className="w-4 h-4" aria-hidden="true" />
            <span>Proyectos</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "collaborations"}
            onClick={() => setActiveTab("collaborations")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
              activeTab === "collaborations"
                ? "bg-accent text-background font-semibold"
                : "text-muted hover:text-foreground"
            }`}
          >
            <Users2 className="w-4 h-4" aria-hidden="true" />
            <span>Colaboraciones</span>
          </button>
        </div>

        {activeTab === "projects" ? (
          <AdminProjectsPanel refreshKey={refreshKey} />
        ) : (
          <AdminCollaborationsPanel refreshKey={refreshKey} />
        )}
      </main>
    </div>
  );
}
