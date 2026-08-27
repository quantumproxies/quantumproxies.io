"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Logo } from "./Logo";
import { ButtonLink } from "./ui/Button";
import { registerCta, site } from "@/lib/site";

export function Navbar() {
  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 border-b border-white/[0.06] bg-navy-900/70 backdrop-blur-xl"
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link href="/" aria-label="QuantumProxies tools home">
          <Logo />
        </Link>
        <div className="hidden items-center gap-1 md:flex">
          <Link href="/free-tools" className="rounded-lg px-3 py-2 text-sm text-slate-300 transition hover:text-white">
            Free tools
          </Link>
          <Link href="/#tools" className="rounded-lg px-3 py-2 text-sm text-slate-300 transition hover:text-white">
            Playgrounds
          </Link>
          <Link href="/dataset-builder" className="rounded-lg px-3 py-2 text-sm text-slate-300 transition hover:text-white">
            Dataset Builder
          </Link>
          <a href={site.urls.pricing} className="rounded-lg px-3 py-2 text-sm text-slate-300 transition hover:text-white">
            Pricing
          </a>
        </div>
        <div className="flex items-center gap-2">
          <a
            href={site.urls.home}
            className="hidden rounded-lg px-3 py-2 text-sm text-slate-300 transition hover:text-white sm:block"
          >
            Sign in
          </a>
          <ButtonLink href={registerCta.href} size="sm">
            {registerCta.label}
          </ButtonLink>
        </div>
      </nav>
    </motion.header>
  );
}
