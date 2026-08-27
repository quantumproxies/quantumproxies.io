"use client";

import { useMemo, useState } from "react";
import { CopyButton } from "./CopyButton";
import { Field, TextArea, Segmented, Notice } from "./ui";

type Target = "python" | "node" | "php";

interface ParsedCurl {
  url: string;
  method: string;
  headers: [string, string][];
  data?: string;
  proxy?: string;
  auth?: string;
  userAgent?: string;
}

const SAMPLE = `curl -X POST https://api.example.com/v1/search \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer TOKEN" \\
  -x http://user:pass@proxy.host:8000 \\
  -d '{"q":"laptops","page":1}'`;

/** Tokenize a shell-ish curl command, honoring quotes and line continuations. */
function tokenize(input: string): string[] {
  const tokens: string[] = [];
  const s = input.replace(/\\\r?\n/g, " ");
  let i = 0;
  let cur = "";
  let quote: '"' | "'" | null = null;
  let has = false;
  while (i < s.length) {
    const c = s[i];
    if (quote) {
      if (c === quote) quote = null;
      else cur += c;
    } else if (c === '"' || c === "'") {
      quote = c;
      has = true;
    } else if (/\s/.test(c)) {
      if (has || cur) {
        tokens.push(cur);
        cur = "";
        has = false;
      }
    } else {
      cur += c;
      has = true;
    }
    i++;
  }
  if (has || cur) tokens.push(cur);
  return tokens;
}

function parseCurl(input: string): ParsedCurl | null {
  const tokens = tokenize(input.trim());
  if (!tokens.length || tokens[0] !== "curl") return null;
  const p: ParsedCurl = { url: "", method: "", headers: [] };
  for (let i = 1; i < tokens.length; i++) {
    const t = tokens[i];
    const next = () => tokens[++i];
    switch (t) {
      case "-X":
      case "--request":
        p.method = next().toUpperCase();
        break;
      case "-H":
      case "--header": {
        const h = next();
        const idx = h.indexOf(":");
        if (idx > -1) p.headers.push([h.slice(0, idx).trim(), h.slice(idx + 1).trim()]);
        break;
      }
      case "-d":
      case "--data":
      case "--data-raw":
      case "--data-binary":
        p.data = next();
        break;
      case "-x":
      case "--proxy":
        p.proxy = next();
        break;
      case "-u":
      case "--user":
        p.auth = next();
        break;
      case "-A":
      case "--user-agent":
        p.userAgent = next();
        break;
      case "-b":
      case "--cookie":
        p.headers.push(["Cookie", next()]);
        break;
      case "--compressed":
      case "-L":
      case "--location":
      case "-s":
      case "--silent":
      case "-k":
      case "--insecure":
        break;
      default:
        if (!t.startsWith("-") && /^https?:\/\//i.test(t)) p.url = t;
    }
  }
  if (!p.url) return null;
  if (!p.method) p.method = p.data ? "POST" : "GET";
  if (p.userAgent) p.headers.push(["User-Agent", p.userAgent]);
  return p;
}

function toProxyUrl(proxy: string): string {
  return /^\w+:\/\//.test(proxy) ? proxy : `http://${proxy}`;
}

function genPython(p: ParsedCurl): string {
  const lines = ["import requests", ""];
  if (p.headers.length) {
    lines.push("headers = {");
    for (const [k, v] of p.headers) lines.push(`    ${JSON.stringify(k)}: ${JSON.stringify(v)},`);
    lines.push("}");
  }
  if (p.proxy) {
    const u = toProxyUrl(p.proxy);
    lines.push(`proxies = {"http": ${JSON.stringify(u)}, "https": ${JSON.stringify(u)}}`);
  }
  if (p.data) lines.push(`data = ${JSON.stringify(p.data)}`);
  lines.push("");
  const args = [`${JSON.stringify(p.url)}`];
  if (p.headers.length) args.push("headers=headers");
  if (p.data) args.push("data=data");
  if (p.proxy) args.push("proxies=proxies");
  if (p.auth) {
    const [u, pw] = p.auth.split(":");
    args.push(`auth=(${JSON.stringify(u)}, ${JSON.stringify(pw ?? "")})`);
  }
  lines.push(`response = requests.${p.method.toLowerCase()}(${args.join(", ")})`);
  lines.push("print(response.status_code)");
  lines.push("print(response.text)");
  return lines.join("\n");
}

function genNode(p: ParsedCurl): string {
  const opts: string[] = [`  method: ${JSON.stringify(p.method)},`];
  if (p.headers.length) {
    opts.push("  headers: {");
    for (const [k, v] of p.headers) opts.push(`    ${JSON.stringify(k)}: ${JSON.stringify(v)},`);
    opts.push("  },");
  }
  if (p.data) opts.push(`  body: ${JSON.stringify(p.data)},`);
  const lines: string[] = [];
  if (p.proxy) {
    lines.push("// npm i undici — Node's fetch needs a dispatcher for proxies");
    lines.push('import { ProxyAgent } from "undici";');
    lines.push("");
    lines.push(`const dispatcher = new ProxyAgent(${JSON.stringify(toProxyUrl(p.proxy))});`);
    lines.push("");
    opts.push("  dispatcher,");
  }
  lines.push(`const response = await fetch(${JSON.stringify(p.url)}, {`);
  lines.push(...opts);
  lines.push("});");
  lines.push("");
  lines.push("console.log(response.status);");
  lines.push("console.log(await response.text());");
  return lines.join("\n");
}

function genPhp(p: ParsedCurl): string {
  const lines = ["<?php", "$ch = curl_init();", "", `curl_setopt($ch, CURLOPT_URL, ${JSON.stringify(p.url)});`,
    "curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);",
    `curl_setopt($ch, CURLOPT_CUSTOMREQUEST, ${JSON.stringify(p.method)});`];
  if (p.headers.length) {
    lines.push("curl_setopt($ch, CURLOPT_HTTPHEADER, [");
    for (const [k, v] of p.headers) lines.push(`    ${JSON.stringify(`${k}: ${v}`)},`);
    lines.push("]);");
  }
  if (p.data) lines.push(`curl_setopt($ch, CURLOPT_POSTFIELDS, ${JSON.stringify(p.data)});`);
  if (p.proxy) lines.push(`curl_setopt($ch, CURLOPT_PROXY, ${JSON.stringify(p.proxy)});`);
  if (p.auth) lines.push(`curl_setopt($ch, CURLOPT_USERPWD, ${JSON.stringify(p.auth)});`);
  lines.push("", "$response = curl_exec($ch);", "curl_close($ch);", "echo $response;");
  return lines.join("\n");
}

const TARGETS: { value: Target; label: string }[] = [
  { value: "python", label: "Python" },
  { value: "node", label: "Node.js" },
  { value: "php", label: "PHP" },
];

export function CurlConverter() {
  const [input, setInput] = useState(SAMPLE);
  const [target, setTarget] = useState<Target>("python");

  const { output, error } = useMemo(() => {
    const parsed = parseCurl(input);
    if (!parsed) return { output: "", error: "Couldn't parse a valid cURL command with an http(s) URL." };
    const gen = target === "python" ? genPython : target === "node" ? genNode : genPhp;
    return { output: gen(parsed), error: "" };
  }, [input, target]);

  return (
    <div className="space-y-5">
      <Field label="cURL command">
        <TextArea value={input} onChange={setInput} rows={7} placeholder={SAMPLE} />
      </Field>

      <div className="flex flex-wrap items-center gap-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Convert to</span>
        <Segmented options={TARGETS} value={target} onChange={setTarget} />
      </div>

      {error ? (
        <Notice kind="error">{error}</Notice>
      ) : (
        <Field label="Generated code" hint={<CopyButton value={output} />}>
          <TextArea value={output} rows={12} readOnly />
        </Field>
      )}
    </div>
  );
}
