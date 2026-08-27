import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/Hero";
import { ToolsGrid } from "@/components/ToolsGrid";
import { CtaRegister } from "@/components/CtaRegister";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { freeTools } from "@/lib/freetools";
import { FreeToolCard } from "@/components/freetools/FreeToolCard";

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="mx-auto max-w-6xl px-5 py-8">
        <Reveal>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
                Free tools, no sign-up
              </h2>
              <p className="mt-3 text-pretty text-slate-400">
                Everyday scraping &amp; SEO utilities that run entirely in your browser.
                Nothing to install, nothing leaves your machine.
              </p>
            </div>
            <Link
              href="/free-tools"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-azure-400"
            >
              All free tools
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {freeTools.slice(0, 6).map((tool) => (
            <StaggerItem key={tool.slug} className="h-full">
              <FreeToolCard tool={tool} />
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section id="tools" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-8">
        <Reveal>
          <div className="mb-10 max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
              Live playgrounds for every collector
            </h2>
            <p className="mt-3 text-pretty text-slate-400">
              Each one is a live playground on sample data — test the shape of the
              output, then sign in to run it for real. New collectors ship as
              demand grows.
            </p>
          </div>
        </Reveal>

        <ToolsGrid />
      </section>

      <div className="py-16">
        <CtaRegister />
      </div>
    </>
  );
}
