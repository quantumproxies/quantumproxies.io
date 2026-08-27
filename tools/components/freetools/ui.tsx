"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Field({
  label,
  hint,
  children,
  className,
}: {
  label: string;
  hint?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-2 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-400">
        {label}
        {hint && <span className="font-normal normal-case text-slate-500">{hint}</span>}
      </span>
      {children}
    </label>
  );
}

export function TextArea({
  value,
  onChange,
  placeholder,
  rows = 8,
  mono = true,
  readOnly = false,
}: {
  value: string;
  onChange?: (v: string) => void;
  placeholder?: string;
  rows?: number;
  mono?: boolean;
  readOnly?: boolean;
}) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      readOnly={readOnly}
      spellCheck={false}
      className={cn(
        "w-full resize-y rounded-xl border border-white/10 bg-navy-950/70 p-3.5 text-sm text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-azure-500/60 focus:ring-2 focus:ring-azure-500/20",
        mono && "font-mono text-[13px] leading-relaxed",
        readOnly && "text-slate-300",
      )}
    />
  );
}

export function TextInput({
  value,
  onChange,
  placeholder,
  mono = false,
}: {
  value: string;
  onChange?: (v: string) => void;
  placeholder?: string;
  mono?: boolean;
}) {
  return (
    <input
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      placeholder={placeholder}
      spellCheck={false}
      className={cn(
        "h-11 w-full rounded-xl border border-white/10 bg-navy-950/70 px-3.5 text-sm text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-azure-500/60 focus:ring-2 focus:ring-azure-500/20",
        mono && "font-mono text-[13px]",
      )}
    />
  );
}

export function Segmented<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="inline-flex flex-wrap gap-1 rounded-xl border border-white/10 bg-white/[0.02] p-1">
      {options.map((o) => (
        <button
          key={o.value}
          onClick={() => onChange(o.value)}
          className={cn(
            "rounded-lg px-3 py-1.5 text-sm font-medium transition",
            value === o.value
              ? "bg-azure-500/15 text-azure-300"
              : "text-slate-400 hover:text-slate-200",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Panel({
  title,
  right,
  children,
  className,
}: {
  title?: string;
  right?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("rounded-2xl border border-white/10 bg-white/[0.03] p-5 shadow-card", className)}>
      {(title || right) && (
        <div className="mb-4 flex items-center justify-between">
          {title && <h3 className="text-sm font-semibold text-white">{title}</h3>}
          {right}
        </div>
      )}
      {children}
    </div>
  );
}

export function Notice({
  kind = "info",
  children,
}: {
  kind?: "info" | "error" | "success";
  children: ReactNode;
}) {
  const styles = {
    info: "border-azure-500/25 bg-azure-500/[0.07] text-azure-200",
    error: "border-red-500/30 bg-red-500/[0.08] text-red-200",
    success: "border-emerald-500/30 bg-emerald-500/[0.08] text-emerald-200",
  } as const;
  return (
    <div className={cn("rounded-lg border px-3.5 py-2.5 text-sm", styles[kind])}>
      {children}
    </div>
  );
}
