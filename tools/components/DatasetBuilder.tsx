"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, Database, Download, Globe, RefreshCw } from "lucide-react";
import {
  datasetSources,
  getSource,
  estimate,
  RECORD_TIERS,
  REFRESH_OPTIONS,
  EXPORT_FORMATS,
} from "@/lib/datasets";
import { AnimatedNumber } from "./AnimatedNumber";
import { resolveIcon } from "./icons";
import { ButtonLink } from "./ui/Button";
import { registerCta } from "@/lib/site";
import { formatNumber, formatUsd, cn } from "@/lib/utils";
import { EASE } from "./motion";

const COUNTRIES = ["United States", "United Kingdom", "Germany", "India", "Brazil", "Japan", "Global"];

export function DatasetBuilder() {
  const [sourceId, setSourceId] = useState(datasetSources[0].id);
  const source = getSource(sourceId);

  const defaultFields = useMemo(
    () => source.fields.filter((f) => f.default).map((f) => f.key),
    [source],
  );
  const [selected, setSelected] = useState<string[]>(defaultFields);
  const [tierIdx, setTierIdx] = useState(1); // 100k default
  const [refreshId, setRefreshId] = useState(REFRESH_OPTIONS[0].id);
  const [country, setCountry] = useState(COUNTRIES[0]);
  const [format, setFormat] = useState<string>(EXPORT_FORMATS[0]);

  // when source changes, reset field selection to its defaults
  function pickSource(id: string) {
    setSourceId(id);
    const s = getSource(id);
    setSelected(s.fields.filter((f) => f.default).map((f) => f.key));
  }

  function toggleField(key: string) {
    setSelected((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key],
    );
  }

  const records = RECORD_TIERS[tierIdx];
  const refresh = REFRESH_OPTIONS.find((r) => r.id === refreshId)!;
  const est = estimate(records, refresh.factor);
  const activeFields = source.fields.filter((f) => selected.includes(f.key));

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
      {/* ---------- Builder controls ---------- */}
      <div className="space-y-6">
        {/* Source */}
        <Panel step={1} title="Choose a source">
          <div className="grid gap-3 sm:grid-cols-2">
            {datasetSources.map((s) => {
              const Icon = resolveIcon(s.icon);
              const active = s.id === sourceId;
              return (
                <button
                  key={s.id}
                  onClick={() => pickSource(s.id)}
                  className={cn(
                    "group relative flex items-start gap-3 rounded-xl border p-4 text-left transition",
                    active
                      ? "border-azure-500/50 bg-azure-500/[0.08]"
                      : "border-white/10 bg-white/[0.02] hover:border-white/20",
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition",
                      active
                        ? "border-azure-500/40 bg-azure-500/15 text-azure-400"
                        : "border-white/10 text-slate-400",
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-white">{s.name}</span>
                    </span>
                    <span className="mt-0.5 block text-xs text-slate-400">{s.inventory}</span>
                  </span>
                  {active && (
                    <motion.span
                      layoutId="src-check"
                      className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-azure-500 text-white"
                    >
                      <Check className="h-3 w-3" />
                    </motion.span>
                  )}
                </button>
              );
            })}
          </div>
        </Panel>

        {/* Fields */}
        <Panel step={2} title="Select fields">
          <div className="flex flex-wrap gap-2">
            {source.fields.map((f) => {
              const on = selected.includes(f.key);
              return (
                <button
                  key={f.key}
                  onClick={() => toggleField(f.key)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm transition",
                    on
                      ? "border-azure-500/40 bg-azure-500/10 text-azure-300"
                      : "border-white/10 bg-white/[0.02] text-slate-400 hover:text-slate-200",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-4 w-4 items-center justify-center rounded border",
                      on ? "border-azure-400 bg-azure-500 text-white" : "border-white/20",
                    )}
                  >
                    {on && <Check className="h-3 w-3" />}
                  </span>
                  {f.label}
                </button>
              );
            })}
          </div>
        </Panel>

        {/* Volume + filters */}
        <Panel step={3} title="Volume, geo & refresh">
          <div className="space-y-5">
            {/* volume slider */}
            <div>
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="text-slate-400">Records</span>
                <span className="font-mono font-semibold text-white">{formatNumber(records)}</span>
              </div>
              <input
                type="range"
                min={0}
                max={RECORD_TIERS.length - 1}
                step={1}
                value={tierIdx}
                onChange={(e) => setTierIdx(Number(e.target.value))}
                className="qp-range w-full"
              />
              <div className="mt-1 flex justify-between text-[11px] text-slate-500">
                {RECORD_TIERS.map((t) => (
                  <span key={t}>{t >= 1_000_000 ? `${t / 1_000_000}M` : `${t / 1000}K`}</span>
                ))}
              </div>
            </div>

            {/* geo */}
            <div>
              <label className="mb-2 flex items-center gap-1.5 text-sm text-slate-400">
                <Globe className="h-4 w-4" /> Geo filter
              </label>
              <div className="flex flex-wrap gap-2">
                {COUNTRIES.map((c) => (
                  <button
                    key={c}
                    onClick={() => setCountry(c)}
                    className={cn(
                      "rounded-lg border px-3 py-1.5 text-xs transition",
                      country === c
                        ? "border-azure-500/40 bg-azure-500/10 text-azure-300"
                        : "border-white/10 text-slate-400 hover:text-slate-200",
                    )}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* refresh */}
            <div>
              <label className="mb-2 flex items-center gap-1.5 text-sm text-slate-400">
                <RefreshCw className="h-4 w-4" /> Refresh cadence
              </label>
              <div className="grid gap-2 sm:grid-cols-2">
                {REFRESH_OPTIONS.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => setRefreshId(r.id)}
                    className={cn(
                      "flex items-center justify-between rounded-lg border px-3 py-2 text-left text-sm transition",
                      refreshId === r.id
                        ? "border-azure-500/40 bg-azure-500/10"
                        : "border-white/10 hover:border-white/20",
                    )}
                  >
                    <span className="text-slate-200">{r.label}</span>
                    {r.factor < 1 && (
                      <span className="rounded bg-emerald-400/10 px-1.5 py-0.5 text-[11px] font-medium text-emerald-300">
                        -{Math.round((1 - r.factor) * 100)}%
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Panel>
      </div>

      {/* ---------- Sticky preview + estimate ---------- */}
      <div className="lg:sticky lg:top-24 lg:self-start">
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] shadow-card">
          {/* preview header */}
          <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3.5">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-white">
              <Database className="h-4 w-4 text-azure-400" /> Live preview
            </span>
            <span className="text-xs text-slate-500">{source.name}</span>
          </div>

          {/* preview table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/[0.06] text-slate-400">
                  <AnimatePresence mode="popLayout">
                    {activeFields.map((f) => (
                      <motion.th
                        key={f.key}
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="whitespace-nowrap px-4 py-2.5 font-medium"
                      >
                        {f.label}
                      </motion.th>
                    ))}
                  </AnimatePresence>
                </tr>
              </thead>
              <tbody>
                {source.sample.map((row, i) => (
                  <tr key={i} className="border-b border-white/[0.04] last:border-0">
                    <AnimatePresence mode="popLayout">
                      {activeFields.map((f) => (
                        <motion.td
                          key={f.key}
                          layout
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="whitespace-nowrap px-4 py-2.5 font-mono text-slate-300"
                        >
                          {row[f.key] ?? "—"}
                        </motion.td>
                      ))}
                    </AnimatePresence>
                  </tr>
                ))}
              </tbody>
            </table>
            {activeFields.length === 0 && (
              <p className="px-4 py-8 text-center text-sm text-slate-500">
                Select at least one field to preview.
              </p>
            )}
          </div>

          {/* export formats */}
          <div className="flex items-center gap-2 border-t border-white/[0.06] px-5 py-3">
            <span className="text-xs text-slate-500">Export</span>
            {EXPORT_FORMATS.map((fmt) => (
              <button
                key={fmt}
                onClick={() => setFormat(fmt)}
                className={cn(
                  "rounded-md px-2 py-1 text-xs font-medium transition",
                  format === fmt ? "bg-azure-500/15 text-azure-300" : "text-slate-500 hover:text-slate-300",
                )}
              >
                {fmt}
              </button>
            ))}
          </div>

          {/* estimate */}
          <div className="border-t border-white/[0.06] bg-navy-950/40 p-5">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs text-slate-400">Estimated price</p>
                <p className="mt-1 text-3xl font-bold text-white">
                  <AnimatedNumber value={est.total} format={formatUsd} />
                </p>
              </div>
              <div className="text-right text-xs text-slate-400">
                <p>{formatNumber(records)} records</p>
                <p className="mt-0.5">
                  <span className="font-mono text-slate-300">
                    <AnimatedNumber value={est.perRecord * 1000} format={(n) => formatUsd(n)} />
                  </span>{" "}
                  / 1K
                </p>
              </div>
            </div>

            <AnimatePresence>
              {est.saved > 0 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-3 flex items-center justify-between rounded-lg bg-emerald-400/[0.08] px-3 py-2 text-xs"
                >
                  <span className="text-emerald-300">{refresh.note}</span>
                  <span className="font-semibold text-emerald-300">
                    save {formatUsd(est.saved)}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            <ButtonLink href={registerCta.href} size="lg" className="group mt-4 w-full">
              <Download className="h-5 w-5" />
              Export dataset — start free
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </ButtonLink>
            <p className="mt-2 text-center text-xs text-slate-500">
              {registerCta.sub} · {records >= 100000 ? "First snapshot on the house" : "Covered by free credits"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Panel({
  step,
  title,
  children,
}: {
  step: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: EASE }}
      className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 shadow-card"
    >
      <div className="mb-4 flex items-center gap-3">
        <span className="flex h-7 w-7 items-center justify-center rounded-full border border-azure-500/30 bg-azure-500/10 text-xs font-bold text-azure-400">
          {step}
        </span>
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
          {title}
        </h3>
      </div>
      {children}
    </motion.div>
  );
}
