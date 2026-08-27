"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { ButtonLink } from "./ui/Button";
import { registerCta, site } from "@/lib/site";
import { EASE } from "./motion";

const perks = ["No credit card", "5,000 free credits", "Cancel anytime"];

/**
 * The conversion band reused at the bottom of every tool page.
 * This is the single most important element on the funnel.
 */
export function CtaRegister({
  heading = "Run it for real — free.",
  sub = "Spin up an API key and get 5,000 credits on the house. Every tool here works live the moment you sign in.",
}: {
  heading?: string;
  sub?: string;
}) {
  return (
    <section className="mx-auto max-w-6xl px-5">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: EASE }}
        className="relative overflow-hidden rounded-3xl border border-azure-500/20 bg-gradient-to-br from-navy-800 to-navy-900 p-10 text-center shadow-glow-lg md:p-16"
      >
        {/* rotating conic glow */}
        <motion.div
          aria-hidden
          className="conic-glow absolute -top-1/2 left-1/2 h-[140%] w-[140%] -translate-x-1/2 opacity-30 blur-2xl"
          animate={{ rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        />
        <div className="relative">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mx-auto max-w-2xl text-balance text-3xl font-bold tracking-tight text-white md:text-5xl"
          >
            {heading}
          </motion.h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-base text-slate-300 md:text-lg">
            {sub}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href={registerCta.href} size="lg" className="group">
              {registerCta.label}
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </ButtonLink>
            <ButtonLink href={site.urls.pricing} size="lg" variant="secondary">
              See pricing
            </ButtonLink>
          </div>

          <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-400">
            {perks.map((p) => (
              <li key={p} className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-azure-400" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  );
}
