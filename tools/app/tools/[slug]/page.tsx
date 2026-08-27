import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, Check } from "lucide-react";
import { getTool, toolSlugs, tools } from "@/lib/tools";
import { resolveIcon } from "@/components/icons";
import { ToolPlayground } from "@/components/ToolPlayground";
import { ToolCard } from "@/components/ToolCard";
import { CtaRegister } from "@/components/CtaRegister";
import { Reveal } from "@/components/motion";
import { Badge } from "@/components/ui/Badge";

export function generateStaticParams() {
  return toolSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const tool = getTool(params.slug);
  if (!tool) return {};
  return {
    title: tool.name,
    description: tool.tagline,
  };
}

export default function ToolPage({ params }: { params: { slug: string } }) {
  const tool = getTool(params.slug);
  if (!tool || tool.slug === "dataset-builder") notFound();

  const Icon = resolveIcon(tool.icon);
  const related = tools
    .filter((t) => t.slug !== tool.slug && t.category === tool.category)
    .slice(0, 3);
  const fill = related.length < 3
    ? tools.filter((t) => t.slug !== tool.slug && !related.includes(t)).slice(0, 3 - related.length)
    : [];
  const relatedShown = [...related, ...fill];

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <Link
        href="/#tools"
        className="inline-flex items-center gap-1.5 text-sm text-slate-400 transition hover:text-azure-400"
      >
        <ArrowLeft className="h-4 w-4" /> All tools
      </Link>

      {/* header */}
      <div className="mt-8 flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-azure-500/20 bg-azure-500/10 text-azure-400 shadow-glow">
              <Icon className="h-6 w-6" />
            </span>
            <Badge>{tool.category}</Badge>
          </div>
          <h1 className="mt-5 text-3xl font-bold tracking-tight text-white md:text-4xl">
            {tool.name}
          </h1>
          <p className="mt-3 text-pretty text-lg text-slate-300">{tool.tagline}</p>
          <p className="mt-3 text-pretty text-slate-400">{tool.description}</p>
        </div>
      </div>

      {/* playground */}
      <div className="mt-10">
        <ToolPlayground tool={tool} />
      </div>

      {/* highlights */}
      <Reveal>
        <ul className="mt-10 grid gap-4 sm:grid-cols-3">
          {tool.highlights.map((h) => (
            <li
              key={h}
              className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4"
            >
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-azure-400" />
              <span className="text-sm text-slate-300">{h}</span>
            </li>
          ))}
        </ul>
      </Reveal>

      {/* related */}
      {relatedShown.length > 0 && (
        <div className="mt-16">
          <h2 className="mb-6 text-xl font-semibold text-white">Related tools</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedShown.map((t) => (
              <ToolCard key={t.slug} tool={t} />
            ))}
          </div>
        </div>
      )}

      <div className="mt-20">
        <CtaRegister
          heading={`Run ${tool.name} for real`}
          sub={`Get 5,000 free credits and call the ${tool.name} endpoint live from your own code.`}
        />
      </div>
    </div>
  );
}
