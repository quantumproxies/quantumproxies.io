"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { FreeTool } from "@/lib/freetools";
import { resolveIcon } from "@/components/icons";

export function FreeToolCard({ tool }: { tool: FreeTool }) {
  const Icon = resolveIcon(tool.icon);
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="group h-full"
    >
      <Link
        href={`/free-tools/${tool.slug}`}
        className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-card transition-colors hover:border-azure-500/40"
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-azure-500/0 to-azure-500/[0.06] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <div className="relative flex items-center justify-between">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-azure-500/20 bg-azure-500/10 text-azure-400 shadow-glow">
            <Icon className="h-5 w-5" />
          </span>
          <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
            Free
          </span>
        </div>
        <h3 className="relative mt-5 text-lg font-semibold text-white">{tool.name}</h3>
        <p className="relative mt-2 flex-1 text-sm leading-relaxed text-slate-400">{tool.tagline}</p>
        <span className="relative mt-5 inline-flex items-center gap-1 text-sm font-medium text-azure-400">
          Open tool
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </Link>
    </motion.div>
  );
}
