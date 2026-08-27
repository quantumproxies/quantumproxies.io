"use client";

import { useMemo, useState } from "react";
import { Check, X } from "lucide-react";
import { Field, TextArea, TextInput, Notice } from "./ui";

const SAMPLE = `User-agent: *
Disallow: /private/
Disallow: /*.pdf$
Allow: /private/public-report.pdf

User-agent: Googlebot
Disallow: /no-google/`;

interface Rule { allow: boolean; pattern: string }
interface Group { agents: string[]; rules: Rule[] }

function parse(txt: string): Group[] {
  const groups: Group[] = [];
  let cur: Group | null = null;
  let expectAgents = false;
  for (let line of txt.split("\n")) {
    line = line.replace(/#.*$/, "").trim();
    if (!line) continue;
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const field = line.slice(0, idx).trim().toLowerCase();
    const value = line.slice(idx + 1).trim();
    if (field === "user-agent") {
      if (!cur || !expectAgents) { cur = { agents: [], rules: [] }; groups.push(cur); }
      cur.agents.push(value.toLowerCase());
      expectAgents = true;
    } else if (field === "allow" || field === "disallow") {
      if (!cur) { cur = { agents: ["*"], rules: [] }; groups.push(cur); }
      expectAgents = false;
      if (value !== "" || field === "disallow") cur.rules.push({ allow: field === "allow", pattern: value });
    }
  }
  return groups;
}

/** Convert a robots path pattern (with * and $) to a regex. */
function toRegex(pattern: string): RegExp {
  let re = "";
  for (const c of pattern) {
    if (c === "*") re += ".*";
    else if (c === "$") re += "$";
    else re += c.replace(/[.+?^${}()|[\]\\]/g, "\\$&");
  }
  return new RegExp("^" + re);
}

function pickGroup(groups: Group[], ua: string): Group | null {
  const lua = ua.toLowerCase();
  let specific: Group | null = null;
  let star: Group | null = null;
  for (const g of groups) {
    for (const a of g.agents) {
      if (a === "*") star = star ?? g;
      else if (lua.includes(a)) specific = specific ?? g;
    }
  }
  return specific ?? star;
}

interface Verdict { allowed: boolean; rule?: Rule; reason: string }

function evaluate(groups: Group[], ua: string, path: string): Verdict {
  const g = pickGroup(groups, ua);
  if (!g) return { allowed: true, reason: "No matching group — crawling allowed by default." };
  let best: Rule | null = null;
  let bestLen = -1;
  for (const r of g.rules) {
    if (r.pattern === "" && !r.allow) continue; // empty Disallow = allow all, no constraint
    if (toRegex(r.pattern).test(path)) {
      const len = r.pattern.length;
      if (len > bestLen || (len === bestLen && r.allow && best && !best.allow)) {
        best = r; bestLen = len;
      }
    }
  }
  if (!best) return { allowed: true, reason: "No rule matches this path — allowed." };
  return {
    allowed: best.allow,
    rule: best,
    reason: `${best.allow ? "Allow" : "Disallow"}: ${best.pattern || "/"} is the most specific matching rule.`,
  };
}

export function RobotsTester() {
  const [robots, setRobots] = useState(SAMPLE);
  const [ua, setUa] = useState("Googlebot");
  const [path, setPath] = useState("/private/public-report.pdf");

  const verdict = useMemo(() => {
    const p = path.startsWith("/") ? path : "/" + path;
    return evaluate(parse(robots), ua, p);
  }, [robots, ua, path]);

  return (
    <div className="space-y-5">
      <Field label="robots.txt contents">
        <TextArea value={robots} onChange={setRobots} rows={10} placeholder={SAMPLE} />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="User-agent">
          <TextInput value={ua} onChange={setUa} placeholder="Googlebot" />
        </Field>
        <Field label="Path to test">
          <TextInput value={path} onChange={setPath} placeholder="/some/path" mono />
        </Field>
      </div>

      <div
        className={
          "flex items-center gap-3 rounded-xl border p-4 " +
          (verdict.allowed
            ? "border-emerald-500/30 bg-emerald-500/[0.08]"
            : "border-red-500/30 bg-red-500/[0.08]")
        }
      >
        <span
          className={
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-full " +
            (verdict.allowed ? "bg-emerald-500/15 text-emerald-300" : "bg-red-500/15 text-red-300")
          }
        >
          {verdict.allowed ? <Check className="h-5 w-5" /> : <X className="h-5 w-5" />}
        </span>
        <div>
          <p className={"font-semibold " + (verdict.allowed ? "text-emerald-200" : "text-red-200")}>
            {verdict.allowed ? "Allowed" : "Disallowed"}
          </p>
          <p className="text-sm text-slate-300">{verdict.reason}</p>
        </div>
      </div>

      <Notice kind="info">
        Following robots.txt keeps your scraping polite and lowers block rates. This checks
        Allow/Disallow with <code className="font-mono">*</code> and <code className="font-mono">$</code>{" "}
        wildcards using longest-match precedence.
      </Notice>
    </div>
  );
}
