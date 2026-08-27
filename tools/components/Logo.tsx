import { cn } from "@/lib/utils";

/** Compact QuantumProxies orbital mark rendered as inline SVG. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={cn("h-8 w-8", className)}
      aria-hidden
    >
      <defs>
        <linearGradient id="qp-grad" x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#5cb6f8" />
          <stop offset="1" stopColor="#1877d6" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="21" stroke="url(#qp-grad)" strokeOpacity="0.35" strokeWidth="1.5" />
      <ellipse cx="24" cy="24" rx="20" ry="8" stroke="url(#qp-grad)" strokeWidth="1.5" transform="rotate(35 24 24)" />
      <ellipse cx="24" cy="24" rx="20" ry="8" stroke="url(#qp-grad)" strokeWidth="1.5" transform="rotate(-35 24 24)" />
      <path d="M16 30l6-14 4 9 3-5" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="34" cy="15" r="2.4" fill="#5cb6f8" />
    </svg>
  );
}

export function Logo({ className, showParent = false }: { className?: string; showParent?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="leading-none">
        <span className="text-lg font-bold tracking-tight">
          <span className="text-white">Quantic</span>
          <span className="text-azure-400">Data</span>
        </span>
        {showParent && (
          <span className="mt-0.5 block text-[10px] font-medium uppercase tracking-wider text-slate-500">
            by QuantumProxies
          </span>
        )}
      </span>
    </span>
  );
}
