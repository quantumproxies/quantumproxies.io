"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { tools, categories, type ToolCategory } from "@/lib/tools";
import { ToolCard } from "./ToolCard";
import { cn } from "@/lib/utils";

type Filter = "All" | ToolCategory;

export function ToolsGrid() {
  const [filter, setFilter] = useState<Filter>("All");
  const filters: Filter[] = ["All", ...categories];
  const shown = filter === "All" ? tools : tools.filter((t) => t.category === filter);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "relative rounded-full px-4 py-2 text-sm font-medium transition",
              filter === f ? "text-white" : "text-slate-400 hover:text-slate-200",
            )}
          >
            {filter === f && (
              <motion.span
                layoutId="filter-pill"
                className="absolute inset-0 rounded-full border border-azure-500/40 bg-azure-500/10"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative">{f}</span>
          </button>
        ))}
      </div>

      <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((tool) => (
            <motion.div
              key={tool.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
            >
              <ToolCard tool={tool} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
