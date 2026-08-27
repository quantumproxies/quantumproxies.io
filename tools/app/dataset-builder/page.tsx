import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { DatasetBuilder } from "@/components/DatasetBuilder";
import { CtaRegister } from "@/components/CtaRegister";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/motion";

export const metadata: Metadata = {
  title: "Dataset Builder",
  description:
    "Assemble a fresh web dataset visually — pick a source, choose fields, filter by geo, and get a live price estimate. Amazon, Google Maps, Jobs, Real Estate & more at $2.50 / 1K records.",
};

export default function DatasetBuilderPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm text-slate-400 transition hover:text-azure-400"
      >
        <ArrowLeft className="h-4 w-4" /> Home
      </Link>

      <Reveal>
        <div className="mt-8 max-w-2xl">
          <Badge dot>Flagship tool</Badge>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white md:text-5xl">
            Dataset <span className="text-gradient-azure">Builder</span>
          </h1>
          <p className="mt-4 text-pretty text-lg text-slate-300">
            Assemble a production-ready web dataset in three steps. Pick a source,
            choose the fields you need, dial in volume and geo — and watch the
            price update live. Export to JSON, CSV or Parquet the moment you sign in.
          </p>
        </div>
      </Reveal>

      <div className="mt-10">
        <DatasetBuilder />
      </div>

      <div className="mt-24">
        <CtaRegister
          heading="Ship this dataset today"
          sub="Create a free account, get 5,000 credits, and export your first snapshot — no sales call, no minimum."
        />
      </div>
    </div>
  );
}
