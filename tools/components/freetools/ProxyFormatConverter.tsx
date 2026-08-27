"use client";

import { useMemo, useState } from "react";
import { CopyButton } from "./CopyButton";
import { Field, TextArea, Segmented, Notice } from "./ui";

type Proxy = { host: string; port: string; user?: string; pass?: string; scheme?: string };
type OutFormat = "url" | "colon" | "curl" | "python" | "json";

const SAMPLE = `192.168.1.10:8080
203.0.113.7:3128:john:s3cret
user:pass@198.51.100.4:9000
http://alice:pw@10.0.0.5:8000`;

function parseLine(raw: string): Proxy | null {
  let line = raw.trim();
  if (!line) return null;
  let scheme: string | undefined;
  const schemeMatch = line.match(/^([a-z0-9]+):\/\//i);
  if (schemeMatch) {
    scheme = schemeMatch[1].toLowerCase();
    line = line.slice(schemeMatch[0].length);
  }
  // user:pass@host:port
  if (line.includes("@")) {
    const [auth, hostPart] = line.split("@");
    const [user, pass] = auth.split(":");
    const [host, port] = hostPart.split(":");
    if (!host || !port) return null;
    return { host, port, user, pass, scheme };
  }
  // colon-delimited
  const parts = line.split(":");
  if (parts.length === 2) return { host: parts[0], port: parts[1], scheme };
  if (parts.length === 4) return { host: parts[0], port: parts[1], user: parts[2], pass: parts[3], scheme };
  return null;
}

function render(proxies: Proxy[], fmt: OutFormat): string {
  const authUrl = (p: Proxy) => {
    const scheme = p.scheme ?? "http";
    const cred = p.user ? `${p.user}:${p.pass ?? ""}@` : "";
    return `${scheme}://${cred}${p.host}:${p.port}`;
  };
  switch (fmt) {
    case "url":
      return proxies.map(authUrl).join("\n");
    case "colon":
      return proxies
        .map((p) => (p.user ? `${p.host}:${p.port}:${p.user}:${p.pass ?? ""}` : `${p.host}:${p.port}`))
        .join("\n");
    case "curl":
      return proxies
        .map((p) => `curl -x ${authUrl(p)} https://ipinfo.io/json`)
        .join("\n");
    case "python":
      return [
        "import requests",
        "",
        "proxies_list = [",
        ...proxies.map((p) => `    "${authUrl(p)}",`),
        "]",
        "",
        "for proxy in proxies_list:",
        '    r = requests.get("https://ipinfo.io/json",',
        '                     proxies={"http": proxy, "https": proxy})',
        "    print(r.json())",
      ].join("\n");
    case "json":
      return JSON.stringify(
        proxies.map((p) => ({
          host: p.host,
          port: Number(p.port),
          ...(p.user ? { username: p.user, password: p.pass ?? "" } : {}),
          url: authUrl(p),
        })),
        null,
        2,
      );
  }
}

const FORMATS: { value: OutFormat; label: string }[] = [
  { value: "url", label: "URL" },
  { value: "colon", label: "host:port:user:pass" },
  { value: "curl", label: "cURL" },
  { value: "python", label: "Python" },
  { value: "json", label: "JSON" },
];

export function ProxyFormatConverter() {
  const [input, setInput] = useState(SAMPLE);
  const [fmt, setFmt] = useState<OutFormat>("url");

  const { output, parsed, invalid } = useMemo(() => {
    const lines = input.split("\n").filter((l) => l.trim());
    const proxies: Proxy[] = [];
    let bad = 0;
    for (const l of lines) {
      const p = parseLine(l);
      if (p) proxies.push(p);
      else bad++;
    }
    return { output: render(proxies, fmt), parsed: proxies.length, invalid: bad };
  }, [input, fmt]);

  return (
    <div className="space-y-5">
      <div className="grid gap-5 lg:grid-cols-2">
        <Field label="Input proxies" hint={`${parsed} parsed`}>
          <TextArea value={input} onChange={setInput} rows={12} placeholder={SAMPLE} />
        </Field>
        <Field
          label="Output"
          hint={<CopyButton value={output} />}
        >
          <TextArea value={output} rows={12} readOnly />
        </Field>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Convert to
        </span>
        <Segmented options={FORMATS} value={fmt} onChange={setFmt} />
      </div>

      {invalid > 0 && (
        <Notice kind="error">
          {invalid} line{invalid > 1 ? "s" : ""} couldn&rsquo;t be parsed. Supported:
          {" "}
          <code className="font-mono">ip:port</code>,{" "}
          <code className="font-mono">ip:port:user:pass</code>,{" "}
          <code className="font-mono">user:pass@ip:port</code>,{" "}
          <code className="font-mono">scheme://…</code>
        </Notice>
      )}
    </div>
  );
}
