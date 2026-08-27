import { Hero } from "@/components/Hero";
import { ToolsGrid } from "@/components/ToolsGrid";
import { CtaRegister } from "@/components/CtaRegister";
import { Reveal } from "@/components/motion";

export default function HomePage() {
  return (
    <>
      <Hero />

      <section id="tools" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-8">
        <Reveal>
          <div className="mb-10 max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
              A tool for every collector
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
