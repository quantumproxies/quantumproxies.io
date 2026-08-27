"use client";

import { useMemo, useState } from "react";
import { CopyButton } from "./CopyButton";
import { Field, TextInput, Notice, Panel } from "./ui";

const KEY = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";

/** UTF-8 safe base64. */
function b64(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin);
}

/** Standard Google uule ("w+" canonical form) for a location string. */
function makeUule(location: string): { uule: string; warn?: string } {
  const len = location.length;
  if (len === 0) return { uule: "" };
  if (len >= KEY.length) {
    // The length byte only maps cleanly for names < 64 chars.
    return { uule: "w+CAIQICI" + KEY[len % KEY.length] + b64(location), warn: "Location is long (≥64 chars); shorter canonical names are more reliable." };
  }
  return { uule: "w+CAIQICI" + KEY[len] + b64(location) };
}

export function UuleGenerator() {
  const [location, setLocation] = useState("New York,New York,United States");
  const [query, setQuery] = useState("best coffee shops");

  const { uule, warn } = useMemo(() => makeUule(location.trim()), [location]);
  const searchUrl = uule
    ? `https://www.google.com/search?q=${encodeURIComponent(query)}&uule=${encodeURIComponent(uule)}`
    : "";

  return (
    <div className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Canonical location" hint="City,Region,Country">
          <TextInput value={location} onChange={setLocation} placeholder="London,England,United Kingdom" />
        </Field>
        <Field label="Search query (optional)">
          <TextInput value={query} onChange={setQuery} placeholder="best coffee shops" />
        </Field>
      </div>

      <Panel title="uule parameter" right={<CopyButton value={uule} />}>
        <code className="block break-all rounded-lg border border-white/10 bg-navy-950/70 p-3.5 font-mono text-[13px] text-emerald-300">
          {uule || "—"}
        </code>
      </Panel>

      <Panel title="Ready-to-use search URL" right={<CopyButton value={searchUrl} />}>
        <code className="block break-all rounded-lg border border-white/10 bg-navy-950/70 p-3.5 font-mono text-[13px] text-azure-300">
          {searchUrl || "—"}
        </code>
      </Panel>

      {warn && <Notice kind="info">{warn}</Notice>}

      <Notice kind="info">
        Tip: use Google&rsquo;s canonical location names (e.g.{" "}
        <code className="font-mono">New York,New York,United States</code>) for the most accurate
        geo-located SERPs. Pair with a residential IP in the same country for best results.
      </Notice>
    </div>
  );
}
