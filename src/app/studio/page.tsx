import type { Metadata } from "next";
import { StudioNavbar } from "@/components/studio/StudioNavbar";
import { StudioHero } from "@/components/studio/StudioHero";
import { StudioServicesBento } from "@/components/studio/StudioServicesBento";
import { StudioFeaturedProof } from "@/components/studio/StudioFeaturedProof";
import { StudioProcess } from "@/components/studio/StudioProcess";
import { StudioContact } from "@/components/studio/StudioContact";
import { StudioFooter } from "@/components/studio/StudioFooter";

export const metadata: Metadata = {
  title: "PromptToProd (PTP) — From AI Prompt to Production Software",
  description:
    "AI-native product & automation studio. High-performance Next.js websites, deterministic AI workflows, and custom MVPs engineered with obsessive QA.",
  alternates: {
    canonical: "https://spukerrs.vercel.app/studio",
  },
  openGraph: {
    title: "PromptToProd (PTP) — From AI Prompt to Production Software",
    description:
      "High-performance websites, AI automations, and custom MVPs built with AI velocity and audited line by line for production.",
    url: "https://spukerrs.vercel.app/studio",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "PromptToProd (PTP) — From AI Prompt to Production Software",
    description:
      "High-performance websites, AI automations, and custom MVPs built with AI velocity and audited line by line for production.",
  },
};

export default function StudioPage() {
  return (
    <div className="relative min-h-screen flex flex-col justify-between bg-background text-foreground selection:bg-accent/25 selection:text-foreground">
      <StudioNavbar />

      <main className="flex-1 w-full">
        <StudioHero />
        <StudioServicesBento />
        <StudioFeaturedProof />
        <StudioProcess />
        <StudioContact />
      </main>

      <StudioFooter />
    </div>
  );
}
