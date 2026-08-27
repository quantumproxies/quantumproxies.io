"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Badge } from "./ui/Badge";
import { ButtonLink } from "./ui/Button";
import { JsonPreview } from "./JsonPreview";
import { registerCta, site } from "@/lib/site";
import { EASE } from "./motion";

const stats = [
  { value: "90M+", label: "Residential IPs" },
  { value: "200+", label: "Countries" },
  { value: "99.9%", label: "Uptime" },
  { value: "$2.50", label: "/ 1K records" },
];

const heroSample = {
  source: "amazon:products",
  filters: { country: "US", category: "electronics" },
  records: 100000,
  price_usd: 250,
  formats: ["json", "csv", "parquet"],
};

export function Hero() {
  return (
    <section className="relative mx-auto max-w-6xl px-5 pt-16 pb-20 md:pt-24">
      <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        {/* copy */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <Badge dot>Live playground · sample data</Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.05 }}
            className="mt-6 text-balance text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl"
          >
            <span className="text-white">Turn the web into</span>{" "}
            <span className="text-gradient-azure">clean data</span>
            <span className="text-white">.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.12 }}
            className="mt-5 max-w-xl text-pretty text-lg text-slate-300"
          >
            Build datasets, scrape any URL, track prices and search rankings —
            in your browser, right now. Every tool runs on{" "}
            <span className="text-white">90M+ residential IPs</span>. Go live with{" "}
            <span className="text-white">{site.freeCredits} free credits</span>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.18 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <ButtonLink href="/dataset-builder" size="lg" className="group">
              <Sparkles className="h-5 w-5" />
              Open Dataset Builder
            </ButtonLink>
            <ButtonLink href={registerCta.href} size="lg" variant="secondary" className="group">
              {registerCta.label}
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </ButtonLink>
          </motion.div>

          {/* stats */}
          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-12 grid grid-cols-4 gap-4 border-t border-white/[0.06] pt-6"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="text-xl font-bold text-white md:text-2xl">{s.value}</dt>
                <dd className="mt-0.5 text-xs text-slate-400">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* floating preview */}
        <motion.div
          initial={{ opacity: 0, y: 30, rotateX: 8 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
          className="relative"
        >
          <div className="absolute -inset-4 -z-10 rounded-3xl bg-azure-500/10 blur-3xl" />
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="glass-strong rounded-2xl p-5 shadow-glow-lg"
          >
            <div className="mb-3 flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
              <span className="ml-2 text-xs text-slate-500">POST /v1/datasets</span>
            </div>
            <JsonPreview data={heroSample} className="border-white/[0.06] bg-navy-950/70" />
            <div className="mt-3 flex items-center justify-between rounded-xl border border-azure-500/20 bg-azure-500/[0.06] px-4 py-3">
              <span className="text-sm text-slate-300">Estimated snapshot</span>
              <span className="font-mono text-sm font-semibold text-azure-400">$250.00</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
