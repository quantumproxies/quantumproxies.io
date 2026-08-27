"use client";

import { useMemo, useState } from "react";
import { ArrowRightLeft } from "lucide-react";
import { CopyButton } from "./CopyButton";
import { Field, TextArea, Segmented, Notice } from "./ui";

type Dir = "json2csv" | "csv2json";

const SAMPLE_JSON = `[
  { "name": "Aurora Headphones", "price": 199.99, "in_stock": true },
  { "name": "Nimbus Keyboard", "price": 89, "in_stock": true },
  { "name": "Vertex Webcam", "price": 64.5, "in_stock": false }
]`;

const DELIMS = [
  { value: ",", label: "Comma" },
  { value: ";", label: "Semicolon" },
  { value: "\t", label: "Tab" },
] as const;

function esc(v: unknown, d: string): string {
  let s = typeof v === "object" && v !== null ? JSON.stringify(v) : String(v ?? "");
  if (s.includes('"') || s.includes(d) || s.includes("\n")) {
    s = '"' + s.replace(/"/g, '""') + '"';
  }
  return s;
}

function jsonToCsv(text: string, d: string): string {
  const data = JSON.parse(text);
  const rows: Record<string, unknown>[] = Array.isArray(data) ? data : [data];
  const keys: string[] = [];
  for (const r of rows) for (const k of Object.keys(r)) if (!keys.includes(k)) keys.push(k);
  const lines = [keys.map((k) => esc(k, d)).join(d)];
  for (const r of rows) lines.push(keys.map((k) => esc(r[k], d)).join(d));
  return lines.join("\n");
}

/** Parse CSV honoring quoted fields with the given delimiter. */
function parseCsv(text: string, d: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; }
        else inQuotes = false;
      } else field += c;
    } else if (c === '"') {
      inQuotes = true;
    } else if (c === d) {
      row.push(field); field = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); field = "";
      rows.push(row); row = [];
    } else field += c;
  }
  if (field.length || row.length) { row.push(field); rows.push(row); }
  return rows.filter((r) => r.length && !(r.length === 1 && r[0] === ""));
}

function coerce(v: string): unknown {
  if (v === "") return "";
  if (v === "true") return true;
  if (v === "false") return false;
  if (v === "null") return null;
  if (/^-?\d+(\.\d+)?$/.test(v)) return Number(v);
  return v;
}

function csvToJson(text: string, d: string): string {
  const rows = parseCsv(text, d);
  if (!rows.length) return "[]";
  const headers = rows[0];
  const out = rows.slice(1).map((r) => {
    const o: Record<string, unknown> = {};
    headers.forEach((h, i) => (o[h] = coerce(r[i] ?? "")));
    return o;
  });
  return JSON.stringify(out, null, 2);
}

export function JsonCsvConverter() {
  const [dir, setDir] = useState<Dir>("json2csv");
  const [input, setInput] = useState(SAMPLE_JSON);
  const [delim, setDelim] = useState<string>(",");

  const { output, error } = useMemo(() => {
    if (!input.trim()) return { output: "", error: "" };
    try {
      return {
        output: dir === "json2csv" ? jsonToCsv(input, delim) : csvToJson(input, delim),
        error: "",
      };
    } catch (e) {
      return { output: "", error: e instanceof Error ? e.message : "Conversion failed." };
    }
  }, [input, dir, delim]);

  function swap() {
    setDir((d) => (d === "json2csv" ? "csv2json" : "json2csv"));
    setInput(output || "");
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Segmented
          options={[
            { value: "json2csv", label: "JSON → CSV" },
            { value: "csv2json", label: "CSV → JSON" },
          ]}
          value={dir}
          onChange={(v) => setDir(v as Dir)}
        />
        <div className="flex items-center gap-3">
          <button
            onClick={swap}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-white/[0.08]"
          >
            <ArrowRightLeft className="h-3.5 w-3.5" /> Swap
          </button>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">Delimiter</span>
            <Segmented options={DELIMS as unknown as { value: string; label: string }[]} value={delim} onChange={setDelim} />
          </div>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Field label={dir === "json2csv" ? "JSON input" : "CSV input"}>
          <TextArea value={input} onChange={setInput} rows={14} />
        </Field>
        <Field
          label={dir === "json2csv" ? "CSV output" : "JSON output"}
          hint={output ? <CopyButton value={output} /> : undefined}
        >
          <TextArea value={output} rows={14} readOnly />
        </Field>
      </div>

      {error && <Notice kind="error">{error}</Notice>}
    </div>
  );
}
