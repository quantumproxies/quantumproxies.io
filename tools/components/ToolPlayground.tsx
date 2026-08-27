"use client";

import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Loader2, Check, Lock, Globe2, ArrowRight } from "lucide-react";
import type { Tool } from "@/lib/tools";
import { JsonPreview } from "./JsonPreview";
import { ButtonLink } from "./ui/Button";
import { registerCta } from "@/lib/site";
import { EASE } from "./motion";

type Status = "idle" | "running" | "done";

const FREE_RUNS = 2;

const STEPS = [
  { label: "Routing through residential IP", ms: 650 },
  { label: "Rendering & clearing anti-bot", ms: 750 },
  { label: "Parsing structured response", ms: 550 },
];

export function ToolPlayground({ tool }: { tool: Tool }) {
  const [value, setValue] = useState(tool.input.sample);
  const [status, setStatus] = useState<Status>("idle");
  const [step, setStep] = useState(-1);
  const [runsLeft, setRunsLeft] = useState(FREE_RUNS);
  const [showResult, setShowResult] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const gated = runsLeft <= 0;

  const run = useCallback(() => {
    if (status === "running" || gated) return;
    setShowResult(false);
    setStatus("running");
    setStep(0);
    timers.current.forEach(clearTimeout);
    timers.current = [];

    let acc = 0;
    STEPS.forEach((s, i) => {
      acc += s.ms;
      timers.current.push(
        setTimeout(() => setStep(i + 1), acc),
      );
    });
    timers.current.push(
      setTimeout(() => {
        setStatus("done");
        setShowResult(true);
        setRunsLeft((r) => r - 1);
      }, acc + 200),
    );
  }, [status, gated]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Left: controls + request */}
      <div className="flex flex-col gap-5">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-card">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            {tool.input.label}
          </label>
          <div className="mt-3 flex gap-2">
            <div className="relative flex-1">
              <Globe2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder={tool.input.placeholder}
                spellCheck={false}
                className="h-12 w-full rounded-xl border border-white/10 bg-navy-950/70 pl-9 pr-3 font-mono text-sm text-slate-100 outline-none transition focus:border-azure-500/60 focus:ring-2 focus:ring-azure-500/20"
              />
            </div>
            <button
              onClick={run}
              disabled={status === "running" || gated}
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-gradient-to-b from-azure-500 to-azure-600 px-5 text-sm font-semibold text-white shadow-glow transition hover:shadow-glow-lg disabled:opacity-60"
            >
              {status === "running" ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Play className="h-4 w-4" />
              )}
              Run
            </button>
          </div>

          {/* run meter */}
          <div className="mt-3 flex items-center justify-between text-xs">
            <span className="text-slate-500">Endpoint</span>
            <span
              className={
                gated ? "font-medium text-amber-300" : "text-slate-400"
              }
            >
              {gated ? "Free demo runs used" : `${runsLeft} free demo run${runsLeft === 1 ? "" : "s"} left`}
            </span>
          </div>
          <code className="mt-1 block truncate font-mono text-xs text-azure-400/90">
            {tool.endpoint}
          </code>
        </div>

        {/* request preview */}
        <div className="rounded-2xl border border-white/10 bg-navy-950/60 p-5">
          <div className="mb-2 flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
            <span className="ml-2 text-xs text-slate-500">request</span>
          </div>
          <pre className="overflow-x-auto font-mono text-[12.5px] leading-relaxed text-slate-300">
            {tool.request}
          </pre>
        </div>
      </div>

      {/* Right: live steps + response */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-card">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Response
          </span>
          <AnimatePresence>
            {status === "done" && (
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-1 rounded-full bg-emerald-400/10 px-2.5 py-0.5 text-xs font-medium text-emerald-300"
              >
                <Check className="h-3 w-3" /> 200 OK
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-4 min-h-[280px]">
          {/* idle */}
          {status === "idle" && (
            <div className="flex h-[280px] flex-col items-center justify-center text-center text-slate-500">
              <Globe2 className="h-8 w-8 text-slate-600" />
              <p className="mt-3 text-sm">Press <span className="text-slate-300">Run</span> to see live output.</p>
            </div>
          )}

          {/* running steps */}
          {status === "running" && (
            <ul className="space-y-3 py-4">
              {STEPS.map((s, i) => {
                const active = i === step;
                const done = i < step;
                return (
                  <motion.li
                    key={s.label}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-3 text-sm"
                  >
                    <span
                      className={
                        "flex h-6 w-6 items-center justify-center rounded-full border " +
                        (done
                          ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-300"
                          : active
                            ? "border-azure-500/50 bg-azure-500/10 text-azure-400"
                            : "border-white/10 text-slate-600")
                      }
                    >
                      {done ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : active ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <span className="h-1.5 w-1.5 rounded-full bg-current" />
                      )}
                    </span>
                    <span className={done || active ? "text-slate-200" : "text-slate-500"}>
                      {s.label}
                    </span>
                  </motion.li>
                );
              })}
            </ul>
          )}

          {/* result */}
          <AnimatePresence>
            {showResult && status === "done" && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <JsonPreview data={tool.response} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* gate CTA */}
        <AnimatePresence>
          {gated && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-5 flex flex-col items-center gap-3 rounded-xl border border-azure-500/25 bg-azure-500/[0.07] p-5 text-center"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-azure-500/15 text-azure-400">
                <Lock className="h-4 w-4" />
              </span>
              <p className="text-sm text-slate-200">
                You&rsquo;ve used your free demo runs. Get{" "}
                <span className="font-semibold text-white">5,000 credits</span> to
                run unlimited real requests.
              </p>
              <ButtonLink href={registerCta.href} className="group">
                {registerCta.label}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </ButtonLink>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
