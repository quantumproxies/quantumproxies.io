import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { getFreeTool, freeToolSlugs, freeTools } from "@/lib/freetools";
import { resolveIcon } from "@/components/icons";
import { FreeToolRenderer } from "@/components/freetools/registry";
import { FreeToolCard } from "@/components/freetools/FreeToolCard";
import { CtaRegister } from "@/components/CtaRegister";
import { Reveal } from "@/components/motion";
import { Badge } from "@/components/ui/Badge";

export function generateStaticParams() {
  return freeToolSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const tool = getFreeTool(params.slug);
  if (!tool) return {};
  return {
    title: tool.name,
    description: tool.description,
    keywords: tool.keywords,
  };
}

export default function FreeToolPage({ params }: { params: { slug: string } }) {
  const tool = getFreeTool(params.slug);
  if (!tool) notFound();

  const Icon = resolveIcon(tool.icon);
  const related = freeTools.filter((t) => t.slug !== tool.slug).slice(0, 3);

  return (
    <div className="mx-auto max-w-5xl px-5 py-12">
      <Link
        href="/free-tools"
        className="inline-flex items-center gap-1.5 text-sm text-slate-400 transition hover:text-azure-400"
      >
        <ArrowLeft className="h-4 w-4" /> All free tools
      </Link>

      <div className="mt-8">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-azure-500/20 bg-azure-500/10 text-azure-400 shadow-glow">
            <Icon className="h-6 w-6" />
          </span>
          <Badge className="border-emerald-400/30 bg-emerald-400/10 text-emerald-300">Free · in-browser</Badge>
        </div>
        <h1 className="mt-5 text-3xl font-bold tracking-tight text-white md:text-4xl">{tool.name}</h1>
        <p className="mt-3 max-w-2xl text-pretty text-slate-300">{tool.description}</p>
      </div>

      <div className="mt-10 rounded-3xl border border-white/10 bg-navy-900/40 p-5 shadow-card md:p-7">
        <FreeToolRenderer slug={tool.slug} />
      </div>

      <div className="mt-16">
        <h2 className="mb-6 text-xl font-semibold text-white">More free tools</h2>
        <Reveal>
          <div className="grid gap-5 sm:grid-cols-3">
            {related.map((t) => (
              <FreeToolCard key={t.slug} tool={t} />
            ))}
          </div>
        </Reveal>
      </div>

      <div className="mt-20">
        <CtaRegister
          heading="Take it to production"
          sub="When these tools aren't enough, run real requests behind 90M+ residential IPs — 5,000 free credits to start."
        />
      </div>
    </div>
  );
}
