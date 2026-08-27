import type { Metadata } from "next";
import { freeTools } from "@/lib/freetools";
import { FreeToolCard } from "@/components/freetools/FreeToolCard";
import { CtaRegister } from "@/components/CtaRegister";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: "Free web-data tools for scraping & SEO",
  description:
    "Free browser tools: proxy format converter, user-agent generator, cURL-to-code, Google UULE generator, JSON⇄CSV converter and robots.txt tester. No sign-up, nothing leaves your browser.",
};

export default function FreeToolsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <Reveal>
        <div className="max-w-2xl">
          <Badge dot>100% free · no sign-up</Badge>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white md:text-5xl">
            Free <span className="text-gradient-azure">web-data tools</span>
          </h1>
          <p className="mt-4 text-pretty text-lg text-slate-300">
            Everyday utilities for scraping and SEO — they run entirely in your browser,
            need no account, and never send your data anywhere. Built by the team behind
            QuantumProxies.
          </p>
        </div>
      </Reveal>

      <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {freeTools.map((tool) => (
          <StaggerItem key={tool.slug} className="h-full">
            <FreeToolCard tool={tool} />
          </StaggerItem>
        ))}
      </Stagger>

      <div className="mt-20">
        <CtaRegister
          heading="Need the data at scale?"
          sub="These tools are free forever. When you're ready to collect real data behind proxies, get 5,000 free credits on QuantumProxies."
        />
      </div>
    </div>
  );
}
